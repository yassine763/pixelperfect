import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { InnovationSection } from './components/InnovationSection';
import { ServicesDarkSection } from './components/ServicesDarkSection';
import { HowWeHelpSection } from './components/HowWeHelpSection';
import { TeamSection } from './components/TeamSection';
import { JoinBannerSection } from './components/JoinBannerSection';
import { FooterSection } from './components/FooterSection';
import { QuoteModal, VideoFilmModal } from './components/Modals';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState('Solar Panels');
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const handleOpenQuote = (context = 'Solar Panels') => {
    setQuoteContext(context);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#141F1A]">
      <Header onOpenQuote={handleOpenQuote} />

      <main>
        <HeroSection onOpenQuote={handleOpenQuote} />
        <MissionSection onOpenVideo={() => setVideoModalOpen(true)} />
        <InnovationSection />
        <ServicesDarkSection onOpenQuote={handleOpenQuote} />
        <HowWeHelpSection />
        <TeamSection />
        <JoinBannerSection onOpenQuote={handleOpenQuote} />
      </main>

      <FooterSection />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialTopic={quoteContext}
        onClose={() => setQuoteModalOpen(false)}
      />

      <VideoFilmModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />
    </div>
  );
}
