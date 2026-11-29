import { useEffect, useState } from 'react';
import { CurrencyCode } from './data/currencies';
import { HolidayPackage, PackageRegion } from './data/destinations';
import { LegalDocKey } from './data/legal';
import { VideoReelItem } from './data/socialProof';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RannUtsavSpotlight } from './components/RannUtsavSpotlight';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { SocialProofSection } from './components/SocialProofSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ItineraryModal } from './components/ItineraryModal';
import { EnquiryModal } from './components/EnquiryModal';
import { VideoLightboxModal } from './components/VideoLightboxModal';
import { LegalModal } from './components/LegalModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = window.localStorage.getItem('cara_currency') as CurrencyCode | null;
      if (saved && ['GBP', 'USD', 'AUD', 'CAD', 'EUR', 'INR'].includes(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage restrictions
    }
    return 'GBP';
  });

  const [activeRegion, setActiveRegion] = useState<PackageRegion>('domestic');
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryPrefill, setEnquiryPrefill] = useState<string>('');
  const [selectedPackage, setSelectedPackage] = useState<HolidayPackage | null>(null);
  const [autoPrintItinerary, setAutoPrintItinerary] = useState(false);
  const [activeVideoReel, setActiveVideoReel] = useState<VideoReelItem | null>(null);
  const [activeLegalKey, setActiveLegalKey] = useState<LegalDocKey | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Persist display currency selection
  useEffect(() => {
    try {
      window.localStorage.setItem('cara_currency', currency);
    } catch {
      // Ignore storage restrictions
    }
  }, [currency]);

  // Listen for Google Maps Platform Demo Key quota warning event
  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const handleOpenEnquiry = (prefillDestination?: string) => {
    setEnquiryPrefill(prefillDestination ?? '');
    setEnquiryModalOpen(true);
  };

  const handleOpenItinerary = (pkg: HolidayPackage, triggerPrint = false) => {
    setSelectedPackage(pkg);
    setAutoPrintItinerary(triggerPrint);
  };

  const handleNavigateRegion = (region: PackageRegion) => {
    setActiveRegion(region);
    const el = document.getElementById('destinations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#122334]">
      {/* Google Maps Platform Demo Key Quota Notice Banner */}
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        currency={currency}
        onCurrencyChange={setCurrency}
        onOpenEnquiry={handleOpenEnquiry}
        onNavigateRegion={handleNavigateRegion}
      />

      <main>
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />

        <RannUtsavSpotlight
          currency={currency}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenItinerary={handleOpenItinerary}
        />

        <PackagesSection
          currency={currency}
          activeRegion={activeRegion}
          onRegionChange={setActiveRegion}
          onOpenItinerary={handleOpenItinerary}
          onOpenEnquiry={handleOpenEnquiry}
        />

        <ServicesSection onOpenEnquiry={handleOpenEnquiry} />

        <AboutSection onOpenEnquiry={handleOpenEnquiry} />

        <SocialProofSection
          onOpenVideo={(reel) => setActiveVideoReel(reel)}
          onOpenEnquiry={handleOpenEnquiry}
        />

        <ContactSection />
      </main>

      <Footer
        onOpenLegal={(key) => setActiveLegalKey(key)}
        onNavigateRegion={handleNavigateRegion}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Interactive Modals */}
      <ItineraryModal
        pkg={selectedPackage}
        currency={currency}
        autoPrint={autoPrintItinerary}
        onClose={() => {
          setSelectedPackage(null);
          setAutoPrintItinerary(false);
        }}
        onEnquire={handleOpenEnquiry}
      />

      <EnquiryModal
        open={enquiryModalOpen}
        prefillDestination={enquiryPrefill}
        onClose={() => setEnquiryModalOpen(false)}
      />

      <VideoLightboxModal
        reel={activeVideoReel}
        onClose={() => setActiveVideoReel(null)}
        onPlanSimilar={handleOpenEnquiry}
      />

      <LegalModal
        activeKey={activeLegalKey}
        onSelectKey={(key) => setActiveLegalKey(key)}
        onClose={() => setActiveLegalKey(null)}
      />

      {/* Floating AI Travel Concierge & WhatsApp Quick-Chat */}
      <AiAssistantWidget currency={currency} onOpenEnquiry={handleOpenEnquiry} />
    </div>
  );
}
