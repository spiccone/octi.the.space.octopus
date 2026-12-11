import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OriginStorySection } from './components/OriginStorySection';
import { EditionsSection } from './components/EditionsSection';
import { BenchTransitionSection } from './components/BenchTransitionSection';
import { SignupSection } from './components/SignupSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedConcept, setSelectedConcept] = useState<string>('');
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  function handleJumpToSignup() {
    const signupEl = document.getElementById('signup');
    if (signupEl) {
      signupEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      emailInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }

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
        <EditionsSection
          selectedConcept={selectedConcept}
          onSelectConcept={setSelectedConcept}
          onJumpToSignup={handleJumpToSignup}
        />
        <BenchTransitionSection />
      </main>
      <Footer />
    </div>
  );
}
