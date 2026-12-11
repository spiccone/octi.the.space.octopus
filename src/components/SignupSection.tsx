import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { HERO_NEBULA_BACKDROP } from '../data/octiContent';

const STORAGE_KEY = 'octi_drop_waitlist_v1';

interface SavedSignup {
  name: string;
  email: string;
  favoriteForm: string;
  joinedAt: string;
}

interface SignupSectionProps {
  selectedConcept: string;
  emailInputRef: RefObject<HTMLInputElement | null>;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function SignupSection({
  selectedConcept,
  emailInputRef,
}: SignupSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [favoriteForm, setFavoriteForm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [savedEntry, setSavedEntry] = useState<SavedSignup | null>(null);
  const [isEditing, setIsEditing] = useState(false);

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
        }
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }
  }, []);

  useEffect(() => {
    if (selectedConcept) {
      setFavoriteForm(selectedConcept);
      if (savedEntry && !isEditing) {
        const updated: SavedSignup = {
          ...savedEntry,
          favoriteForm: selectedConcept,
        };
        setSavedEntry(updated);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage write errors
        }
      }
    }
  }, [selectedConcept]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError('Please enter your email so I can let you know when Drop 01 opens.');
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setError('That does not look like a valid email address. Please check for typos.');
      return;
    }

    const entry: SavedSignup = {
      name: name.trim(),
      email: trimmedEmail,
      favoriteForm: favoriteForm.trim(),
      joinedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage write errors
    }

    setError(null);
    setSavedEntry(entry);
    setIsEditing(false);
  }

  function handleResetForNewEmail() {
    setIsEditing(true);
    setName('');
    setEmail('');
    setError(null);
    setTimeout(() => {
      emailInputRef.current?.focus();
    }, 50);
  }

  function handleEditCurrent() {
    if (savedEntry) {
      setName(savedEntry.name);
      setEmail(savedEntry.email);
      setFavoriteForm(savedEntry.favoriteForm);
    }
    setIsEditing(true);
    setError(null);
  }

  const showForm = !savedEntry || isEditing;

  return (
    <section
      id="signup"
      className="relative overflow-hidden border-t border-[#F6F7FC]/8 py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="section-nebula-fade pointer-events-none absolute inset-0 overflow-hidden opacity-25"
      >
        <img
          src={HERO_NEBULA_BACKDROP.src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-110 rotate-180 object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#F6F7FC]/14 bg-[#101428]/90 p-8 backdrop-blur-sm sm:p-10 lg:p-12">
          <p className="text-xs font-medium text-[#F2D27A]">
            Drop 01 Waitlist
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.18] tracking-tight text-[#F6F7FC]">
            Claim first dibs on the first drop.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#C8D0E4]">
            Pop your email in below and I&apos;ll send one friendly note as soon
            as the first batch of Octis goes live.
          </p>

          {showForm ? (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="waitlist-name"
                    className="block text-sm font-medium text-[#F6F7FC]"
                  >
                    First name <span className="font-normal text-[#A4AEC8]">(optional)</span>
                  </label>
                  <input
                    id="waitlist-name"
                    type="text"
                    autoComplete="given-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex"
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#F6F7FC]/14 bg-[#070914] px-4 py-2.5 text-sm text-[#F6F7FC] placeholder:text-[#A4AEC8]/60 transition-colors duration-150 focus:border-[#84F28B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="block text-sm font-medium text-[#F6F7FC]"
                  >
                    Email address
                  </label>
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
                    className={`mt-2 block min-h-[46px] w-full rounded-xl border bg-[#070914] px-4 py-2.5 text-sm text-[#F6F7FC] placeholder:text-[#A4AEC8]/60 transition-colors duration-150 focus:outline-none ${
                      error
                        ? 'border-[#F87171] focus:border-[#F87171]'
                        : 'border-[#F6F7FC]/14 focus:border-[#84F28B]'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="waitlist-idea"
                  className="block text-sm font-medium text-[#F6F7FC]"
                >
                  Favorite or silly Octi idea{' '}
                  <span className="font-normal text-[#A4AEC8]">(optional)</span>
                </label>
                <input
                  id="waitlist-idea"
                  type="text"
                  value={favoriteForm}
                  onChange={(e) => setFavoriteForm(e.target.value)}
                  placeholder="e.g., Classic Glow-Eye Octi, Black Cat Octi, Taco Octi..."
                  className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#F6F7FC]/14 bg-[#070914] px-4 py-2.5 text-sm text-[#F6F7FC] placeholder:text-[#A4AEC8]/60 transition-colors duration-150 focus:border-[#84F28B] focus:outline-none"
                />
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

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="min-h-[46px] cursor-pointer rounded-full bg-[#84F28B] px-7 py-3 text-sm font-semibold text-[#070914] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9DF7A3]"
                >
                  {isEditing ? 'Update Drop List Entry' : 'Join the Drop List'}
                </button>

                {isEditing && savedEntry ? (
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="min-h-[40px] cursor-pointer text-sm font-medium text-[#A4AEC8] whitespace-nowrap hover:text-[#F6F7FC]"
                  >
                    Cancel
                  </button>
                ) : (
                  <p className="text-xs text-[#A4AEC8]">
                    Zero spam. Just a ping when Octis are ready.
                  </p>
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
                    You&apos;re on the Drop 01 list
                    {savedEntry.name ? `, ${savedEntry.name}` : ''}!
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C8D0E4]">
                    I&apos;ll send a note to{' '}
                    <span className="font-medium text-[#F6F7FC]">
                      {savedEntry.email}
                    </span>{' '}
                    as soon as the first batch of Octis goes live.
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

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#F6F7FC]/10 pt-4">
                    <button
                      type="button"
                      onClick={handleEditCurrent}
                      className="min-h-[40px] cursor-pointer text-xs font-semibold text-[#84F28B] whitespace-nowrap hover:underline underline-offset-4"
                    >
                      Edit email or Octi vote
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
