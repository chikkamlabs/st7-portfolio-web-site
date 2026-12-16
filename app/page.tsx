import Topbar from "@/components/topbar";
import Header from "@/components/header";
import Hero from "@/components/hero";
import AboutST7Group from "@/components/aboutst7group";
import Achievements from "@/components/achievements";
import AboutFounder from "@/components/aboutfounder";
import CoreBusiness from "@/components/corebusiness";
import ST7Ecosystem from "@/components/st7ecosystem";
import Projects from "@/components/projects";
import Testimonials from "@/components/testmonials";
import ReachUs from "@/components/reachus";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-deep-navy text-pure-white">
      <Topbar />
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutST7Group />
        <Achievements />
        <AboutFounder />
        <CoreBusiness />
        <ST7Ecosystem />
        <Projects />
        <Testimonials />
        <ReachUs />
      </main>
      <Footer />
    </div>
  );
}
