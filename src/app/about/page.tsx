import AboutPageHome from "@/components/about/about-home";
import Footer from "@/components/homepage/footer";
import HomeHeader from "@/components/homepage/header";

import { AboutMetadata } from "./metadata";

export const metadata = AboutMetadata;

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      <HomeHeader />

      {/* <AboutPageComponent /> */}
      <AboutPageHome />
      <Footer />
    </main>
  );
}
