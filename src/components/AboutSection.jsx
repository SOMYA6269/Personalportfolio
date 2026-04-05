import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

function AboutSection() {
  return (
    <section id="about">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A developer blending computer science fundamentals with modern product execution."
          description="I am Somya Modi, a Computer Science student who enjoys solving technical problems and turning ideas into polished web experiences through backend logic and frontend design."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-[1.7rem] p-6"
          >
            <p className="text-sm leading-7 text-muted sm:text-base">
              I am a <span className="font-semibold text-text">Python Backend Developer</span> and
              <span className="font-semibold text-text"> Frontend Developer</span> focused on building
              experiences that are both technically strong and visually refined. I care about clean
              structure, smooth interactions, and systems that scale well.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-[1.7rem] p-6"
          >
            <p className="text-sm leading-7 text-muted sm:text-base">
              My background in <span className="font-semibold text-text">computer science</span>,
              <span className="font-semibold text-text"> DSA</span>, and real project work helps me move
              comfortably across product thinking, API development, UI implementation, and AI-inspired
              solutions.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
