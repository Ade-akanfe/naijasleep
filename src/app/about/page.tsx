import AboutPageHome from "@/component/about/about-home";
import Footer from "@/component/homepage/footer";
import HomeHeader from "@/component/homepage/header";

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
