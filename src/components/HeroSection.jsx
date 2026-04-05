import { Download, Github, Linkedin, Mouse } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import ParticleBackground from "./ParticleBackground";
import HeroVisual from "./HeroVisual";

const typingWords = [
  "Backend systems",
  "Frontend interfaces",
  "Scalable products",
  "AI-powered ideas",
];

function HeroSection() {
  const { scrollY } = useScroll();
  const gridY = useTransform(scrollY, [0, 500], [0, 100]);
  const contentY = useTransform(scrollY, [0, 500], [0, 55]);
  const visualY = useTransform(scrollY, [0, 500], [0, -30]);
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    const speed = isDeleting ? 45 : 85;

    const timeout = window.setTimeout(() => {
      setTypedText((current) => {
        if (isDeleting) {
          return currentWord.slice(0, current.length - 1);
        }

        return currentWord.slice(0, current.length + 1);
      });

      if (!isDeleting && typedText === currentWord) {
        window.setTimeout(() => setIsDeleting(true), 950);
      }

      if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setWordIndex((current) => (current + 1) % typingWords.length);
      }
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, typedText, wordIndex]);

  return (
    <section id="home" className="relative overflow-hidden">
      <ParticleBackground />

      <motion.div style={{ y: gridY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero-grid bg-[size:42px_42px] opacity-15" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.22),transparent_26%),radial-gradient(circle_at_82%_22%,rgba(56,189,248,0.18),transparent_24%),radial-gradient(circle_at_48%_78%,rgba(14,165,233,0.08),transparent_22%)]" />

      <div className="section-shell flex min-h-[calc(100vh-90px)] items-center pt-10">
        <div className="grid w-full gap-10 xl:grid-cols-[0.82fr_1.18fr] xl:items-center">
          <motion.div
            style={{ y: contentY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-xl"
          >
            <span className="section-tag">Computer Science Student</span>
            <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[3rem] xl:text-[3.35rem]">
              Hi, I am <span className="gradient-text">Somya Modi</span>
              <br />
              and I build <span className="text-text">professional digital products</span>
              {" "}with backend precision.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
              <span className="font-semibold text-text">Python Backend Developer | Frontend Developer</span>
              {" "}creating clean, scalable, and visually polished experiences inspired by modern AI product design.
            </p>

            <div className="mt-5 flex min-h-[32px] items-center text-base text-text sm:text-lg">
              <span className="text-sm text-muted sm:text-base">Focused on&nbsp;</span>
              <span className="gradient-text font-semibold">{typedText}</span>
              <span className="ml-1 h-5 w-px animate-pulse bg-accent-blue" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:modisomy62@gmail.com?subject=Resume%20Request"
                className="primary-button"
              >
                Resume
                <Download className="ml-2" size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/SOMYA6269"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                GitHub
              </motion.a>
              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.linkedin.com/in/somya-modi-793072266"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                LinkedIn
              </motion.a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {[
                { href: "https://github.com/SOMYA6269", icon: Github, label: "GitHub" },
                {
                  href: "https://www.linkedin.com/in/somya-modi-793072266",
                  icon: Linkedin,
                  label: "LinkedIn",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.label}
                    whileHover={{ y: -6, scale: 1.04 }}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/5 text-text transition hover:bg-white/10"
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          <motion.div style={{ y: visualY }} className="xl:pl-4">
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      <div className="flex justify-center pb-10">
        <motion.a
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          href="#about"
          className="flex flex-col items-center gap-2 text-sm text-muted"
        >
          <Mouse size={18} />
          Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}

export default HeroSection;
