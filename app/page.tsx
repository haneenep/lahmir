import About from "@/components/About";
import Contact from "@/components/Contact";
import Divisions from "@/components/Divisions";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SiteHeader from "@/components/SiteHeader";
import Structure from "@/components/Structure";
import Transportation from "@/components/Transportation";
import Why from "@/components/Why";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
      <SiteHeader />
      <main id="main">
        {/* 2. Hero */}
        <Hero />

        {/* 3. About */}
        <About />

        {/* 4. Divisions */}
        <Divisions />

        {/* 5. Transportation spotlight */}
        <Transportation />

        {/* 6. Group structure */}
        <Structure />

        {/* 7. Why LAHMIR */}
        <Why />

        {/* 8. Contact */}
        <Contact />
      </main>

      {/* 9. Footer */}
      <Footer />
    </>
  );
}
