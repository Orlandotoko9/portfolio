import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Objective from "@/components/Objective";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Profile />
      <Skills />
      <Timeline />
      <Projects />
      <Education />
      <Objective />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
