import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignupSection } from './components/SignupSection';
import { OriginStorySection } from './components/OriginStorySection';
import { PastOctisCarousel } from './components/PastOctisCarousel';
import { GallerySection } from './components/GallerySection';
import { BenchTransitionSection } from './components/BenchTransitionSection';
import { Footer } from './components/Footer';
import {
  castOrSwitchVote,
  getStoredActiveVote,
  toConceptSlug,
  type StoredVote,
} from './services/voteService';

export default function App() {
  const [activeVote, setActiveVote] = useState<StoredVote | null>(() =>
    getStoredActiveVote()
  );
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  function handleVoteConcept(conceptName: string) {
    const conceptId = toConceptSlug(conceptName);
    setActiveVote({ conceptId, label: conceptName });
    void castOrSwitchVote(conceptName).catch(() => {
      // Structured Firestore error is already logged by handleFirestoreError
    });
  }

  function handleJumpToSignup() {
    const signupEl = document.getElementById('signup');
    if (signupEl) {
      signupEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      emailInputRef.current?.focus({ preventScroll: true });
      focusTimerRef.current = null;
    }, 350);
  }

  const activeConceptId = activeVote?.conceptId ?? '';
  const selectedConcept = activeVote?.label ?? '';

  return (
    <div className="starfield-canvas min-h-screen text-[#F6F7FC]">
      <Navbar onJoinClick={handleJumpToSignup} />
      <main>
        <HeroSection onJoinClick={handleJumpToSignup} />
        <SignupSection
          selectedConcept={selectedConcept}
          emailInputRef={emailInputRef}
        />
        <OriginStorySection />
        <PastOctisCarousel
          activeConceptId={activeConceptId}
          onSelectConcept={handleVoteConcept}
        />
        <GallerySection
          activeConceptId={activeConceptId}
          onSelectConcept={handleVoteConcept}
          onJumpToSignup={handleJumpToSignup}
        />
        <BenchTransitionSection />
      </main>
      <Footer />
    </div>
  );
}
