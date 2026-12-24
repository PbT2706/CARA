import { useEffect, useState } from 'react';
import { HolidayPackage, PackageRegion } from './data/destinations';
import { LegalDocKey } from './data/legal';
import { VideoReelItem } from './data/socialProof';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpecialExperiencesSection } from './components/SpecialExperiencesSection';
import { PackagesSection } from './components/PackagesSection';
import { CarRentalSection } from './components/CarRentalSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { SocialProofSection } from './components/SocialProofSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ItineraryModal } from './components/ItineraryModal';
import { EnquiryModal } from './components/EnquiryModal';
import { VideoLightboxModal } from './components/VideoLightboxModal';
import { LegalModal } from './components/LegalModal';
import { PhotoCreditsModal } from './components/PhotoCreditsModal';
import { QuickActions } from './components/QuickActions';

export default function App() {
  const [activeRegion, setActiveRegion] = useState<PackageRegion>('domestic');
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryPrefill, setEnquiryPrefill] = useState<string>('');
  const [selectedPackage, setSelectedPackage] = useState<HolidayPackage | null>(null);
  const [autoPrintItinerary, setAutoPrintItinerary] = useState(false);
  const [activeVideoReel, setActiveVideoReel] = useState<VideoReelItem | null>(null);
  const [activeLegalKey, setActiveLegalKey] = useState<LegalDocKey | null>(null);
  const [photoCreditsOpen, setPhotoCreditsOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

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
        onOpenEnquiry={handleOpenEnquiry}
        onNavigateRegion={handleNavigateRegion}
      />

      <main>
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />

        <SpecialExperiencesSection onOpenEnquiry={handleOpenEnquiry} />

        <PackagesSection
          activeRegion={activeRegion}
          onRegionChange={setActiveRegion}
          onOpenItinerary={handleOpenItinerary}
          onOpenEnquiry={handleOpenEnquiry}
        />

        <CarRentalSection onOpenEnquiry={handleOpenEnquiry} />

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
        onOpenPhotoCredits={() => setPhotoCreditsOpen(true)}
        onNavigateRegion={handleNavigateRegion}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Interactive Modals */}
      <ItineraryModal
        pkg={selectedPackage}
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

      <PhotoCreditsModal open={photoCreditsOpen} onClose={() => setPhotoCreditsOpen(false)} />

      {/* Mobile bottom bar & floating WhatsApp button */}
      <QuickActions onOpenEnquiry={handleOpenEnquiry} />
    </div>
  );
}
