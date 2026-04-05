import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

function ProjectsSection({ projects }) {
  return (
    <section id="projects">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected builds blending backend depth with polished interfaces."
          description="A few product experiences that highlight API design, automation, scalable architecture, and careful implementation."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -12, rotateX: 4, rotateY: index % 2 === 0 ? -4 : 4 }}
                className="glass-panel group overflow-hidden rounded-[1.7rem]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.accent} p-5`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_35%)]" />
                  <motion.div
                    animate={{ rotate: [0, 10, 0], scale: [1, 1.08, 1] }}
                    transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"
                  />
                  <div className="relative flex h-full flex-col justify-between rounded-[1.5rem] border border-white/15 bg-slate-950/35 p-5">
                    <div className="flex items-center justify-between">
                      <motion.div
                        whileHover={{ rotate: 8, scale: 1.08 }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10"
                      >
                        <Icon className="text-white" size={22} />
                      </motion.div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/80">
                        Case Study
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[44, 72, 58, 80].map((height, barIndex) => (
                        <motion.div
                          key={height + barIndex}
                          className="rounded-full bg-white/15"
                          style={{ height }}
                          animate={{ opacity: [0.3, 0.7, 0.35], y: [0, -4, 0] }}
                          transition={{
                            duration: 2.5 + barIndex * 0.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-text transition hover:-translate-y-1 hover:text-accent-blue"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-text transition hover:-translate-y-1 hover:text-accent-orange"
                    >
                      <ArrowUpRight size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
