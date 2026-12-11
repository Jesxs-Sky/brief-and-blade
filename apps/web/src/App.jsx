import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ConceptSection } from "./components/ConceptSection";
import { ChallengeSampler } from "./components/ChallengeSampler";
import { HowItWorks } from "./components/HowItWorks";
import { RoadmapSection } from "./components/RoadmapSection";
import { AboutFaqSection } from "./components/AboutFaqSection";
import { Footer } from "./components/Footer";
import { LegalModal } from "./components/LegalModal";

export function App() {
  const [activeLegal, setActiveLegal] = useState(null);

  return (
    <div className="min-h-screen bg-paper text-ink font-sans transition-colors duration-200 ease-[var(--ease-editorial)]">
      <Navbar />
      <main>
        <Hero />
        <ConceptSection />
        <ChallengeSampler />
        <HowItWorks />
        <RoadmapSection />
        <AboutFaqSection />
      </main>
      <Footer onOpenLegal={(docKey) => setActiveLegal(docKey)} />
      <LegalModal
        docKey={activeLegal}
        onClose={() => setActiveLegal(null)}
      />
    </div>
  );
}

export default App;