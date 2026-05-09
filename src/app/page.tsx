import BackgroundCanvas from "@/components/BackgroundCanvas";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <BackgroundCanvas />

      <main className="site-content min-h-screen" style={{ color: "var(--fg)" }}>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Work />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
