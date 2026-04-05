import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

function ExperienceSection({ experience }) {
  return (
    <section id="experience">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="A growth path shaped by product thinking, systems work, and mentoring."
          description="Highlights from the roles and workstreams that helped define my engineering approach."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent-purple via-accent-blue to-accent-orange sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-8">
            {experience.map((item, index) => (
              <motion.div
                key={`${item.role}-${item.period}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className={`relative sm:flex ${index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"}`}
              >
                <motion.div
                  animate={{ scale: [1, 1.18, 1], boxShadow: ["0 0 0 rgba(56,189,248,0)", "0 0 22px rgba(56,189,248,0.55)", "0 0 0 rgba(56,189,248,0)"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.25 }}
                  className="absolute left-4 top-8 h-4 w-4 rounded-full border-4 border-base bg-accent-blue sm:left-1/2 sm:-translate-x-1/2"
                />
                <div className="glass-panel ml-12 rounded-[1.7rem] p-5 sm:ml-0 sm:w-[calc(50%-2rem)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{item.role}</h3>
                      <p className="mt-1 text-sm text-muted">{item.company}</p>
                    </div>
                    <span className="rounded-full border border-border bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
