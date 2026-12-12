import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type RefObject,
} from 'react';
import { AlertCircle, CheckCircle2, Mail, RotateCcw } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/octiContent';
import {
  OCTI_EYE_PATH,
  OCTI_LEFT_EYE_TRANSFORM,
  OCTI_RIGHT_EYE_TRANSFORM,
} from '../data/octiVectorPaths';

const STORAGE_KEY = 'octi_drop_waitlist_v1';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

interface SavedSignup {
  name: string;
  email: string;
  favoriteForm: string;
  newsletterOptIn: boolean;
  joinedAt: string;
  deliveryStatus?: 'sent' | 'fallback';
}

interface SignupSectionProps {
  selectedConcept: string;
  emailInputRef: RefObject<HTMLInputElement | null>;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function buildMailtoHref(entry: SavedSignup): string {
  const subject = encodeURIComponent(
    entry.newsletterOptIn
      ? 'Octi Drop List + Newsletter Signup'
      : 'Octi Drop List Signup'
  );
  const lines = [
    `Email: ${entry.email}`,
    entry.name ? `Name: ${entry.name}` : null,
    entry.favoriteForm ? `Favorite / Octi Idea: ${entry.favoriteForm}` : null,
    `Newsletter opt-in: ${entry.newsletterOptIn ? 'Yes' : 'No (one drop alert only)'}`,
  ].filter(Boolean);

  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

/* Glowing, gently blinking eyes using the exact authentic eye paths from Octi's SVG logo */
function BlinkingOctiEyes() {
  const gradientId = useId();
  const glowFilterId = useId();

  return (
    <div className="mb-4 flex justify-center" aria-hidden="true">
      <svg
        viewBox="1345 1315 610 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-auto overflow-visible sm:h-14"
      >
        <defs>
          <radialGradient id={gradientId} cx="46%" cy="42%" r="62%">
            <stop offset="0%" stopColor="#ECFFF2" />
            <stop offset="52%" stopColor="#84F28B" />
            <stop offset="100%" stopColor="#45C86A" />
          </radialGradient>
          <filter
            id={glowFilterId}
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="24" result="outerHalo" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="innerHalo" />
            <feMerge>
              <feMergeNode in="outerHalo" />
              <feMergeNode in="innerHalo" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter={`url(#${glowFilterId})`}>
          <g transform={OCTI_RIGHT_EYE_TRANSFORM}>
            <path
              className="animate-octi-blink"
              d={OCTI_EYE_PATH}
              fill={`url(#${gradientId})`}
            />
          </g>
          <g transform={OCTI_LEFT_EYE_TRANSFORM}>
            <path
              className="animate-octi-blink"
              d={OCTI_EYE_PATH}
              fill={`url(#${gradientId})`}
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function SignupSection({
  selectedConcept,
  emailInputRef,
}: SignupSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [favoriteForm, setFavoriteForm] = useState('');
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedEntry, setSavedEntry] = useState<SavedSignup | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const isEditingRef = useRef(isEditing);
  isEditingRef.current = isEditing;
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedSignup;
        if (parsed?.email) {
          setSavedEntry(parsed);
          setName(parsed.name || '');
          setEmail(parsed.email || '');
          setFavoriteForm(parsed.favoriteForm || '');
          setNewsletterOptIn(Boolean(parsed.newsletterOptIn));
        }
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }

    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedConcept) {
      return;
    }

    setFavoriteForm(selectedConcept);
    if (!isEditingRef.current) {
      setSavedEntry((prev) => {
        if (!prev) return prev;
        const updated: SavedSignup = {
          ...prev,
          favoriteForm: selectedConcept,
        };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage write errors
        }
        return updated;
      });
    }
  }, [selectedConcept]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError('Please enter your email so I can let you know when the shop opens.');
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setError('That does not look like a valid email address. Please check for typos.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    let deliveryStatus: 'sent' | 'fallback' = 'sent';

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          name: name.trim() || '(not provided)',
          favorite_octi: favoriteForm.trim() || '(none selected)',
          newsletter_opt_in: newsletterOptIn
            ? 'Yes — include me in occasional Octi updates'
            : 'No — one shop-open alert only',
          _subject: newsletterOptIn
            ? 'New Octi Drop List + Newsletter Signup'
            : 'New Octi Drop List Signup',
          _captcha: 'false',
          _template: 'table',
        }),
      });

      if (!response.ok) {
        deliveryStatus = 'fallback';
      }
    } catch {
      deliveryStatus = 'fallback';
    }

    const entry: SavedSignup = {
      name: name.trim(),
      email: trimmedEmail,
      favoriteForm: favoriteForm.trim(),
      newsletterOptIn,
      joinedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      deliveryStatus,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage write errors
    }

    setIsSubmitting(false);
    setSavedEntry(entry);
    setIsEditing(false);
  }

  function handleResetForNewEmail() {
    setIsEditing(true);
    setName('');
    setEmail('');
    setNewsletterOptIn(false);
    setError(null);
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      emailInputRef.current?.focus();
      focusTimerRef.current = null;
    }, 50);
  }

  function handleEditCurrent() {
    if (savedEntry) {
      setName(savedEntry.name);
      setEmail(savedEntry.email);
      setFavoriteForm(savedEntry.favoriteForm);
      setNewsletterOptIn(Boolean(savedEntry.newsletterOptIn));
    }
    setIsEditing(true);
    setError(null);
  }

  const showForm = !savedEntry || isEditing;

  return (
    <section
      id="signup"
      className="relative overflow-hidden pt-4 pb-20 lg:pt-6 lg:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#F6F7FC]/14 bg-[#101428]/90 p-8 backdrop-blur-sm sm:p-10 lg:p-12">
          <div className="text-center">
            <BlinkingOctiEyes />
            <p className="text-xs font-medium tracking-[0.14em] text-[#A4AEC8] uppercase">
              The Shop · Coming Soon
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-[1.15] tracking-tight text-[#F6F7FC]">
              The shop isn&apos;t open yet.
            </h2>
            <p className="mx-auto mt-3.5 max-w-lg text-base leading-relaxed text-[#C8D0E4]">
              Leave your email and you&apos;ll get one message when the first
              Octis are ready to adopt. No newsletter, no spam—unless you check
              the box below.
            </p>
          </div>

          {showForm ? (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              {/* Primary email + Notify me pill bar */}
              <div>
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address
                </label>
                <div
                  className={`flex flex-col gap-2 rounded-2xl border bg-[#070914] p-2 transition-colors duration-150 sm:flex-row sm:items-center sm:rounded-full ${
                    error
                      ? 'border-[#F87171]'
                      : 'border-[#F6F7FC]/16 focus-within:border-[#84F28B]'
                  }`}
                >
                  <input
                    ref={emailInputRef}
                    id="waitlist-email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? 'waitlist-error' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className="min-h-[44px] flex-1 bg-transparent px-4 py-2 text-sm text-[#F6F7FC] placeholder:text-[#A4AEC8]/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[44px] cursor-pointer rounded-full bg-[#84F28B] px-7 py-2.5 text-sm font-semibold text-[#070914] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9DF7A3] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {isSubmitting
                      ? 'Sending…'
                      : isEditing
                        ? 'Update entry'
                        : 'Notify me'}
                  </button>
                </div>
              </div>

              {/* Optional newsletter opt-in checkbox */}
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#F6F7FC]/10 bg-[#070914]/55 px-4 py-3.5 transition-colors duration-150 hover:border-[#F6F7FC]/20">
                <input
                  type="checkbox"
                  checked={newsletterOptIn}
                  onChange={(e) => setNewsletterOptIn(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#F6F7FC]/30 bg-[#070914] accent-[#84F28B]"
                />
                <span className="text-xs leading-relaxed text-[#C8D0E4]">
                  <span className="font-semibold text-[#F6F7FC]">
                    Also sign me up for the occasional Octi newsletter
                  </span>{' '}
                  — new silly disguises, behind-the-scenes prints, and future
                  drops.
                </span>
              </label>

              {/* Optional Name & Favorite Octi Idea */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="waitlist-name"
                    className="block text-xs font-medium text-[#A4AEC8]"
                  >
                    First name <span className="opacity-70">(optional)</span>
                  </label>
                  <input
                    id="waitlist-name"
                    type="text"
                    autoComplete="given-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex"
                    className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#F6F7FC]/12 bg-[#070914]/80 px-3.5 py-2 text-sm text-[#F6F7FC] placeholder:text-[#A4AEC8]/55 transition-colors duration-150 focus:border-[#84F28B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-idea"
                    className="block text-xs font-medium text-[#A4AEC8]"
                  >
                    Favorite or silly Octi idea{' '}
                    <span className="opacity-70">(optional)</span>
                  </label>
                  <input
                    id="waitlist-idea"
                    type="text"
                    value={favoriteForm}
                    onChange={(e) => setFavoriteForm(e.target.value)}
                    placeholder="e.g., Demon Octi, Snowman, Taco Octi…"
                    className="mt-1.5 block min-h-[42px] w-full rounded-xl border border-[#F6F7FC]/12 bg-[#070914]/80 px-3.5 py-2 text-sm text-[#F6F7FC] placeholder:text-[#A4AEC8]/55 transition-colors duration-150 focus:border-[#84F28B] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <div
                  id="waitlist-error"
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-[#F87171]/35 bg-[#F87171]/10 px-4 py-3 text-sm text-[#FECACA]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F87171]"
                    aria-hidden="true"
                  />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#A4AEC8]">
                <p>
                  Sent straight to{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#F6F7FC] underline decoration-[#F6F7FC]/30 underline-offset-4 transition-colors hover:text-[#84F28B]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>

                {isEditing && savedEntry && (
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="min-h-[36px] cursor-pointer font-medium text-[#A4AEC8] whitespace-nowrap hover:text-[#F6F7FC]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          ) : (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 rounded-2xl border border-[#84F28B]/35 bg-[#070914] p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#84F28B]"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-[#F6F7FC]">
                    You&apos;re on the list
                    {savedEntry.name ? `, ${savedEntry.name}` : ''}!
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C8D0E4]">
                    {savedEntry.newsletterOptIn ? (
                      <>
                        I&apos;ll send your shop-open alert and occasional Octi
                        newsletter updates to{' '}
                      </>
                    ) : (
                      <>
                        You&apos;ll get one message at{' '}
                      </>
                    )}
                    <span className="font-medium text-[#F6F7FC]">
                      {savedEntry.email}
                    </span>
                    {!savedEntry.newsletterOptIn &&
                      ' when the first Octis are ready to adopt.'}
                  </p>

                  {savedEntry.favoriteForm && (
                    <p className="mt-3 text-xs text-[#A4AEC8]">
                      <span>Your Octi vote</span>
                      <span aria-hidden="true" className="mx-2 text-[#F2D27A]">
                        ✦
                      </span>
                      <span className="text-[#F6F7FC]">
                        {savedEntry.favoriteForm}
                      </span>
                    </p>
                  )}

                  {savedEntry.deliveryStatus === 'fallback' && (
                    <div className="mt-4 rounded-xl border border-[#F2D27A]/30 bg-[#F2D27A]/8 px-3.5 py-2.5 text-xs text-[#F6F7FC]">
                      <span>
                        Saved here—if you&apos;d like to send it manually too:
                      </span>{' '}
                      <a
                        href={buildMailtoHref(savedEntry)}
                        className="inline-flex items-center gap-1 font-semibold text-[#F2D27A] underline underline-offset-4 hover:text-[#F6F7FC]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Email {CONTACT_EMAIL}</span>
                      </a>
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F6F7FC]/10 pt-4">
                    <button
                      type="button"
                      onClick={handleEditCurrent}
                      className="min-h-[40px] cursor-pointer text-xs font-semibold text-[#84F28B] whitespace-nowrap hover:underline underline-offset-4"
                    >
                      Edit preferences or vote
                    </button>
                    <button
                      type="button"
                      onClick={handleResetForNewEmail}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-medium text-[#A4AEC8] whitespace-nowrap hover:text-[#F6F7FC]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sign up another email</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
