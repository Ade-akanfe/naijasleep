import LandingHomePage from "@/component/homepage/landing";
import AboutSection from "@/component/homepage/about";
import AsSeen from "@/component/homepage/asseen";
import ServicesComponent from "@/component/homepage/services";
import PricingSection from "@/component/homepage/pricing";
import CTASection from "@/component/homepage/cta";
import Footer from "@/component/homepage/footer";

export default function Home() {
  return (
    <div>
      <LandingHomePage />
      <AboutSection />
      <AsSeen />
      <ServicesComponent />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}
