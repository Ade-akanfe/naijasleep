import ServiceSection from "@/components/service/service";
import ServiceLandingPage from "@/components/service/service-home";
import { metadata as MetadataVal } from "./metadata";

export const metadata = MetadataVal;
const ServicePage = () => {
  return (
    <main className="w-full bg-white">
      <ServiceLandingPage />
      <ServiceSection />
    </main>
  );
};

export default ServicePage;
