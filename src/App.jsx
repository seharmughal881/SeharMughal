import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CustomCursor from "./components/customCursor";
import AboutSection from "./components/AboutSection";

import Project from "./components/Project";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";
import Experience from "./components/Experience";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Each component cleans up its own animations; here we only recalculate
    // trigger positions once images/fonts have loaded and changed the layout.
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <div id="home">
        <HeroSection />
      </div>
      <CustomCursor />
      <div id="about">
        <AboutSection />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="projects">
        <Project />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
      <ProgressBar />
    </MotionConfig>
  );
}
