import ServiceSection from "@/component/service/service";
import ServiceLandingPage from "@/component/service/service-home";

const ServicePage = () => {
  return (
    <main className="w-full bg-white">
      <ServiceLandingPage />
      <ServiceSection />
    </main>
  );
};

export default ServicePage;
