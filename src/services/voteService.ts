import {
  doc,
  increment,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

const ACTIVE_VOTE_STORAGE_KEY = 'octi_active_vote_v2';
const LEGACY_VOTED_STORAGE_KEY = 'octi_voted_concepts_v1';

export interface StoredVote {
  conceptId: string;
  label: string;
}

export function toConceptSlug(label: string): string {
  const slug = label
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');

  return slug || 'octi-vote';
}

function sanitizeLabel(label: string): string {
  const cleaned = label.trim().slice(0, 100);
  return cleaned || 'Octi Vote';
}

export function getStoredActiveVote(): StoredVote | null {
  try {
    const raw = window.localStorage.getItem(ACTIVE_VOTE_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        'conceptId' in parsed &&
        'label' in parsed &&
        typeof (parsed as StoredVote).conceptId === 'string' &&
        typeof (parsed as StoredVote).label === 'string' &&
        (parsed as StoredVote).conceptId.length > 0
      ) {
        return {
          conceptId: (parsed as StoredVote).conceptId,
          label: (parsed as StoredVote).label,
        };
      }
    }

    // Migrate gracefully if a browser previously stored votes under the v1 array key
    const legacyRaw = window.localStorage.getItem(LEGACY_VOTED_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed: unknown = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed) && legacyParsed.length > 0) {
        const lastId = legacyParsed[legacyParsed.length - 1];
        if (typeof lastId === 'string' && lastId.length > 0) {
          return { conceptId: lastId, label: '' };
        }
      }
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }

  return null;
}

export function saveStoredActiveVote(vote: StoredVote): void {
  try {
    window.localStorage.setItem(ACTIVE_VOTE_STORAGE_KEY, JSON.stringify(vote));
    window.localStorage.removeItem(LEGACY_VOTED_STORAGE_KEY);
  } catch {
    // Ignore storage write errors in restricted contexts
  }
}

let committedConceptId: string | null = getStoredActiveVote()?.conceptId ?? null;
let writeQueue: Promise<void> = Promise.resolve();

async function incrementConceptOnly(
  conceptId: string,
  label: string
): Promise<void> {
  const path = `voteTotals/${conceptId}`;
  try {
    await setDoc(
      doc(db, 'voteTotals', conceptId),
      {
        conceptId,
        label,
        count: increment(1),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Records a visitor's single active vote, or atomically moves it from their
 * previous choice (-1) to their new choice (+1) in Firestore.
 */
export function castOrSwitchVote(conceptLabel: string): Promise<void> {
  const nextConceptId = toConceptSlug(conceptLabel);
  const nextLabel = sanitizeLabel(conceptLabel);

  // Persist immediately so refreshing the page always keeps the voted button lit
  saveStoredActiveVote({ conceptId: nextConceptId, label: nextLabel });

  const task = writeQueue.then(async () => {
    const previousConceptId = committedConceptId;
    if (previousConceptId === nextConceptId) {
      return;
    }

    if (previousConceptId) {
      try {
        const batch = writeBatch(db);
        batch.update(doc(db, 'voteTotals', previousConceptId), {
          count: increment(-1),
          updatedAt: serverTimestamp(),
        });
        batch.set(
          doc(db, 'voteTotals', nextConceptId),
          {
            conceptId: nextConceptId,
            label: nextLabel,
            count: increment(1),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
        await batch.commit();
        committedConceptId = nextConceptId;
        return;
      } catch {
        // Fallback if the previous document was deleted or already at 0 in Firestore Console
        await incrementConceptOnly(nextConceptId, nextLabel);
        committedConceptId = nextConceptId;
        return;
      }
    }

    await incrementConceptOnly(nextConceptId, nextLabel);
    committedConceptId = nextConceptId;
  });

  // Keep the queue alive even if an individual network write fails
  writeQueue = task.catch(() => undefined);
  return task;
}
