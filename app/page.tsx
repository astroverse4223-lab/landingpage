import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Stats from "@/components/Stats";
import EcosystemMap from "@/components/EcosystemMap";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Projects />
      <Skills />
      <Timeline />
      <EcosystemMap />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
