import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyKaavi from "@/components/WhyKaavi";
import Portfolio from "@/components/Portfolio";
import Stats from "@/components/Stats";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyKaavi />
        <Portfolio />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
