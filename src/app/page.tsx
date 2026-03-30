import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import TargetSection from "@/components/TargetSection";
import ScenarioSection from "@/components/ScenarioSection";
import TrustSection from "@/components/TrustSection";
import ReviewSection from "@/components/ReviewSection";
import PurchaseSection from "@/components/PurchaseSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import KakaoFloat from "@/components/KakaoFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <TargetSection />
        <ScenarioSection />
        <TrustSection />
        <ReviewSection />
        <PurchaseSection />
        <ContactForm />
      </main>
      <Footer />
      <MobileCTA />
      <KakaoFloat />
    </>
  );
}
