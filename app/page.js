"use client";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import CodeHighlights from "@/components/CodeHighlights";
import CodingStats from "@/components/CodingStats";
import Contact from "@/components/Contact";
import DevStats from "@/components/DevStats";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GitHubHeatmap from "@/components/GitHubHeatmap";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import RecruiterBrief from "@/components/RecruiterBrief";
import { useRecruiterMode } from "@/components/RecruiterModeContext";
import RecruiterTour from "@/components/RecruiterTour";
import SectionRail from "@/components/SectionRail";
import Skills from "@/components/Skills";
import TechMarquee from "@/components/TechMarquee";

export default function Home() {

/**
 * Main page — assembles all portfolio sections in order.
 * Each section has a unique id for smooth-scroll navigation.
 */
  const { recruiterMode } = useRecruiterMode();
  if (recruiterMode) {
    return (
      <main className="min-h-screen dark:bg-[#0f172a] bg-transparent overflow-x-hidden">
        <Navbar />
        <SectionRail />
        <Hero />
        <TechMarquee />
        <RecruiterBrief />
        <About />
        <DevStats />
        <Skills />
        <CodingStats leetcodeUsername="Adarsh_Raj26" hackerrankUsername="adarshraj26" />
        <Experience />
        <Projects />
        <CodeHighlights />
        <Achievements />
        <Education />
        <Certifications />
        <Contact />
        <Footer />
        <RecruiterTour />
      </main>
    );
  }
  return (
    <main className="min-h-screen dark:bg-[#0f172a] bg-slate-50 overflow-x-hidden">
      <Navbar />
      <SectionRail />
      <Hero />
      <TechMarquee />
      <About />
      <GitHubHeatmap />
      <DevStats />
      <Skills />
      <CodingStats leetcodeUsername="Adarsh_Raj26" hackerrankUsername="adarshraj26" />
      <Experience />
      <Projects />
      <CodeHighlights />
      <Achievements />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
      <RecruiterTour />
    </main>
  );
}
