import AboutPageHome from "@/components/about/about-home";
import Footer from "@/components/homepage/footer";
import HomeHeader from "@/components/homepage/header";

import { AboutMetadata } from "./metadata";

export const metadata = AboutMetadata;

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      <div className="w-full bg-gray-50 border-b border-gray-100">
        <HomeHeader />
      </div>
      <AboutPageHome />
      <Footer />
    </main>
  );
}
