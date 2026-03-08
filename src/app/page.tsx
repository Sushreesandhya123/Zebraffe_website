import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Features from "@/src/components/Features";
import About from "@/src/components/About";
import Solutions from "@/src/components/Solutions";
import Projects from "@/src/components/Projects";
import Stats from "@/src/components/Stats";
import Testimonials from "@/src/components/Testimonials";
import FAQ from "@/src/components/FAQ";
import Contact from "@/src/components/Contact";
import Blog from "@/src/components/Blog";
import CTA from "@/src/components/CTA";
import Footer from "@/src/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Solutions />
      <Projects />
      <Stats />
      <Testimonials />
      <FAQ />
      <Contact />
      <Blog />
      <CTA />
      <Footer />
    </main>
  );
}