import Image from "next/image";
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

        {/* Product Image Banner */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-warm-gray to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/{__project___{_202603311329.png"
                alt="힐링케어 시트 제품 이미지"
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                <p className="text-lg md:text-2xl font-bold">
                  앉는 것만으로 시작되는 케어
                </p>
                <p className="text-sm md:text-base text-gray-200 mt-2">
                  원적외선 힐링케어 시트, 당신의 일상에 편안함을 더합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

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
