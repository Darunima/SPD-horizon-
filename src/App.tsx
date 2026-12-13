/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AiAndImpactSection } from './components/AiAndImpactSection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FoundersSection } from './components/FoundersSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingAndWhyUsSection } from './components/PricingAndWhyUsSection';
import { ScenariosAndIndustriesSection } from './components/ScenariosAndIndustriesSection';
import { ServicesAndWorkflowSection } from './components/ServicesAndWorkflowSection';
import { WhyAndAboutSection } from './components/WhyAndAboutSection';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState('Free 15-Minute Consultation');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConnect = (topic = 'Free 15-Minute Consultation') => {
    setSelectedTopic(topic);
    scrollToSection('contact');
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100">
      <AmbientBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onConnectClick={() => handleConnect('Free 15-Minute Consultation')} />

        <main className="flex-1">
          <HeroSection
            onBookClick={() => handleConnect('Free 15-Minute Consultation')}
            onExploreServices={() => scrollToSection('services')}
          />

          <WhyAndAboutSection />

          <ServicesAndWorkflowSection
            onSelectServiceForQuote={(serviceTitle) => handleConnect(serviceTitle)}
          />

          <ScenariosAndIndustriesSection
            onRequestScenarioConsult={(scenarioLabel) => handleConnect(scenarioLabel)}
          />

          <AiAndImpactSection />

          <PricingAndWhyUsSection
            onSelectPricingCategory={(category) => handleConnect(category)}
          />

          <FoundersSection />

          <ContactAndFooter selectedTopic={selectedTopic} />
        </main>
      </div>
    </div>
  );
}
