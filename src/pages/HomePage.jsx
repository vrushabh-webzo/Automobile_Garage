// src/pages/HomePage.jsx
import { GARAGE_CONFIG } from '@/utils/constants';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandMarquee } from '@/components/home/BrandMarquee';
import { InstantEstimate } from '@/components/home/InstantEstimate';
import { BeforeAfterSlider } from '@/components/home/BeforeAfterSlider';
import { ReviewsSlider } from '@/components/home/ReviewsSlider';
import {
  ServicesGridSection,
  PackagesSection,
  HowItWorksSection,
  LiveTrackerPreviewSection,
  HealthCheckPreviewSection,
  WhyChooseUsSection,
  TeamSection,
  OffersStripSection,
  FaqSection,
  FinalCtaMapSection,
} from '@/components/home/HomeSections';

export default function HomePage() {
  return (
    <>
      <title>{`${GARAGE_CONFIG.name} | Precision Car Service & Repair in ${GARAGE_CONFIG.cityState}`}</title>
      <meta
        name="description"
        content="Dealer-grade multi-brand car garage in Ahmedabad. Book periodic service, AC repair, denting-painting, 3D alignment & track live status."
      />

      <HeroSection />
      <BrandMarquee />
      <ServicesGridSection />
      <InstantEstimate />
      <PackagesSection />
      <HowItWorksSection />
      <LiveTrackerPreviewSection />
      <HealthCheckPreviewSection />
      <BeforeAfterSlider />
      <WhyChooseUsSection />
      <TeamSection />
      <ReviewsSlider />
      <OffersStripSection />
      <FaqSection />
      <FinalCtaMapSection />
    </>
  );
}
