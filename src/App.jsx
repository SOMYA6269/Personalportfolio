import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CursorGlow from "./components/CursorGlow";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { certifications, experience, projects, skills } from "./data/portfolioData";

const getPreferredTheme = () => {
  if (typeof window === "undefined") {
    return "dark";
  }

  const storedTheme = window.localStorage.getItem("theme");
  if (storedTheme) {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

function App() {
  const [theme, setTheme] = useState(getPreferredTheme);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const sectionNodes = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 },
    );

    sectionNodes.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navItems = useMemo(
    () => [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Certifications", href: "#certifications" },
      { label: "Contact", href: "#contact" },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-base text-text transition-colors duration-500">
      <CursorGlow />
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-72 w-72 rounded-full bg-accent-purple/30 blur-3xl" />
        <div className="absolute right-[-8%] top-[20%] h-96 w-96 rounded-full bg-accent-blue/25 blur-3xl" />
        <div className="absolute bottom-[10%] left-[20%] h-80 w-80 rounded-full bg-accent-orange/20 blur-3xl" />
      </div>

      <Navbar
        activeSection={activeSection}
        navItems={navItems}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />

      <AnimatePresence mode="wait">
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection skills={skills} />
          <ProjectsSection projects={projects} />
          <ExperienceSection experience={experience} />
          <CertificationsSection certifications={certifications} />
          <ContactSection />
        </main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
