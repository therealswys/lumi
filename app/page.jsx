import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Benefits from "@/components/Benefits";
import GamifiedProof from "@/components/GamifiedProof";
import HowItWorks from "@/components/HowItWorks";
import Workbooks from "@/components/Workbooks";
import Interactive from "@/components/Interactive";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SmoothHashScroll from "@/components/SmoothHashScroll";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <SmoothHashScroll />
      <Navbar />
      <Hero />
      <TrustStrip />
      <Benefits />
      <GamifiedProof />
      <HowItWorks />
      <Workbooks />
      <Interactive />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
