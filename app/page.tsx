import About from "@/components/About/About";
import Achievements from "@/components/Achievements/Achievements";
import Background from "@/components/Background/Background";
import Certifications from "@/components/Certifications/Certifications";
import Contact from "@/components/Contact/Contact";
import Education from "@/components/Education/Education";
import Experience from "@/components/Experience/Experience";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Projects from "@/components/Projects/Projects";
import Skills from "@/components/Skills/Skills";
import MouseGlow from "@/components/UI/MouseGlow";
import ScrollProgress from "@/components/UI/ScrollProgress";

export default function Home() {
  return (
    <>
      <Background />
      <MouseGlow />
      <ScrollProgress />
      
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </>
  );
}