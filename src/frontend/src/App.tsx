import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/sections/HeroSection';
import { WhoWeWorkWithSection } from './components/sections/WhoWeWorkWithSection';
import { WhatWeSolveSection } from './components/sections/WhatWeSolveSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { GrowthFrameworkSection } from './components/sections/GrowthFrameworkSection';
import { ResultsSection } from './components/sections/ResultsSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { PricingSection } from './components/sections/PricingSection';
import { FinalCTASection } from './components/sections/FinalCTASection';
import { SiteFooter } from './components/SiteFooter';
import { ApplyModal } from './components/modals/ApplyModal';
import { useApplyModal } from './hooks/useApplyModal';

function App() {
  const { isOpen, closeModal, modalData } = useApplyModal();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <HeroSection />
        <WhoWeWorkWithSection />
        <WhatWeSolveSection />
        <ServicesSection />
        <GrowthFrameworkSection />
        <ResultsSection />
        <HowItWorksSection />
        <PricingSection />
        <FinalCTASection />
      </main>
      <SiteFooter />
      <ApplyModal 
        isOpen={isOpen} 
        onClose={closeModal}
        plan={modalData.plan}
        currency={modalData.currency}
        source={modalData.source}
        externalUrl={modalData.externalUrl}
      />
    </div>
  );
}

export default App;
