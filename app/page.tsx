import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TourSection from '@/components/TourSection';
import AboutVisionSection from '@/components/AboutVisionSection';
import PastEventsSection from '@/components/PastEventsSection';
import CommunityHubSection from '@/components/CommunityHubSection';
import PartnershipSection from '@/components/PartnershipSection';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#1B100B]">
      <Navbar />
      <main>
        <HeroSection />
        <TourSection />
        <AboutVisionSection />
        <PastEventsSection />
        <CommunityHubSection />
        <PartnershipSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
