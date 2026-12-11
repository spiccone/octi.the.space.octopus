import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SignupSection } from './components/SignupSection';
import { OriginStorySection } from './components/OriginStorySection';
import { PastOctisCarousel } from './components/PastOctisCarousel';
import { GallerySection } from './components/GallerySection';
import { BenchTransitionSection } from './components/BenchTransitionSection';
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
        <PastOctisCarousel
          selectedConcept={selectedConcept}
          onSelectConcept={setSelectedConcept}
        />
        <GallerySection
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
