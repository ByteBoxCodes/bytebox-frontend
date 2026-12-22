import Footer from "@/components/layout/Footer";
import HeroSection from "../features/landing/HeroSection";
import FeaturesSection from "../features/landing/components/sections/FeaturesSection";
import LeaderboardPreview from "../features/landing/components/sections/LeaderboardPreview";
import RewardsPreview from "../features/landing/components/sections/RewardsPreview";
import ShopPreview from "../features/landing/components/sections/ShopPreview";
import TestimonialsSection from "../features/landing/components/sections/TestimonialsSection";
import PricingPreview from "../features/landing/components/sections/PricingPreview";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <RewardsPreview />
      <ShopPreview />
      <LeaderboardPreview />
      <PricingPreview />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
