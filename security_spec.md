# Security Specification — Octi the Space Octopus Vote Logging

## Phase 0: Core Security Invariants

1. **Private Vote Counts (Zero Public Reads)**:
   - Public visitors MUST NOT be able to `get` or `list` `/voteTotals/{conceptId}` documents. Vote counts are strictly private to the site owner (`piccones@gmail.com`) via the Firebase Console or verified admin auth.
2. **Default-Deny Catch-All**:
   - Every path not explicitly matched is denied for both reads and writes (`match /{document=**} { allow read, write: if false; }`).
3. **Strict Atomic +1 / -1 Step Only (Non-Negative)**:
   - Creating a new `/voteTotals/{conceptId}` document MUST initialize `count == 1`.
   - Updating an existing `/voteTotals/{conceptId}` document MUST adjust `count` by strictly `+1` (new vote) or `-1` (switching away from an existing vote, only when `existing().count >= 1`), and `count` may never go below `0`. Bulk jumps or floats are denied.
4. **Immutability of Identity & Display Metadata**:
   - `conceptId` MUST match the document ID `{conceptId}` and MUST match `^[a-z0-9]+(-[a-z0-9]+)*$` (length 1–80).
   - On update, `conceptId` and `label` are immutable; `affectedKeys()` may ONLY contain `['count', 'updatedAt']`.
5. **Strict Schema & Server Timestamp Enforcement**:
   - Allowed keys are strictly `['conceptId', 'label', 'count', 'updatedAt']` (no shadow or arbitrary fields).
   - `updatedAt` MUST be a Firestore timestamp equal to `request.time`.
6. **No Public Deletions**:
   - Only a verified admin (`piccones@gmail.com` with `email_verified == true`) may delete a `/voteTotals/{conceptId}` document.

## Dirty Dozen Attack Payloads (Red Team Suite)

1. **Public Count Scraping (`get`)**: Unauthenticated client runs `getDoc(doc(db, 'voteTotals', 'demon-octi'))` -> MUST BE DENIED.
2. **Public Collection Dump (`list`)**: Unauthenticated client runs `getDocs(collection(db, 'voteTotals'))` -> MUST BE DENIED.
3. **Count Inflation on Create**: Client creates `/voteTotals/demon-octi` with `count: 999` -> MUST BE DENIED (`count == 1` required).
4. **Count Inflation on Update**: Client updates `/voteTotals/demon-octi` from `count: 5` to `count: 50` -> MUST BE DENIED (`count == existing().count + 1` required).
5. **Count Griefing / Decrement**: Client updates `/voteTotals/demon-octi` with `count: 0` or `count: -1` -> MUST BE DENIED.
6. **Float / Type Confusion**: Client writes `count: 1.5` or `count: "1"` -> MUST BE DENIED (`count is int` required).
7. **Shadow Field Injection**: Client creates/updates with extra key `{ isWinner: true, role: "admin" }` -> MUST BE DENIED (`hasOnly` enforced).
8. **Label Vandalism on Update**: Client updates existing `/voteTotals/demon-octi` changing `label` to spam text -> MUST BE DENIED (`affectedKeys().hasOnly(['count', 'updatedAt'])` and `label == existing().label`).
9. **ID Mismatch / Cross-Doc Poisoning**: Client writes doc `/voteTotals/demon-octi` with `conceptId: "black-cat-octi"` -> MUST BE DENIED (`incoming().conceptId == conceptId`).
10. **Oversized ID / Payload DoS**: Client writes doc ID of 2,000 chars or `label` of 50,000 chars -> MUST BE DENIED (`size() <= 80` and `size() <= 100`).
11. **Spoofed Client Timestamp**: Client writes `updatedAt: Timestamp.fromMillis(0)` -> MUST BE DENIED (`updatedAt == request.time`).
12. **Unauthenticated Delete / Unverified Admin Email**: Unauthenticated user or signed-in user with unverified email tries to `delete` `/voteTotals/demon-octi` -> MUST BE DENIED.
