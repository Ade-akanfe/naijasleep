import LandingHomePage from "@/components/homepage/landing";
import AboutSection from "@/components/homepage/about";
import AsSeen from "@/components/homepage/asseen";
import ServicesComponent from "@/components/homepage/services";
import PricingSection from "@/components/homepage/pricing";
import CTASection from "@/components/homepage/cta";
import Footer from "@/components/homepage/footer";
import { metadata as HomeMetadata } from "./metadata";

export const metadata = HomeMetadata;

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
