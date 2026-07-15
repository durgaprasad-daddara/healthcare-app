import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import SafetySection from "@/components/SafetySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import HelpFAB from "@/components/HelpFAB";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mt-24">
        <HeroSection />
        <MissionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <SafetySection />
        <CTASection />
      </main>
      <Footer />
      <HelpFAB />
    </>
  );
}
