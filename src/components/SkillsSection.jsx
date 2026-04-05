import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

function SkillsSection({ skills }) {
  return (
    <section id="skills">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built for shipping reliable and scalable products."
          description="From Python frameworks to infrastructure and problem solving, these are the stacks and areas I use most often."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                key={skill.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -10, rotateX: 5, rotateY: -5 }}
                className="glass-panel rounded-[1.7rem] p-5"
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [0, 3, 0, -3, 0] }}
                  transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-purple/30 via-accent-blue/20 to-accent-orange/25"
                >
                  <Icon size={24} className="text-white" />
                </motion.div>
                <h3 className="mt-5 text-lg font-semibold">{skill.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className="rounded-full border border-border bg-white/5 px-3 py-1.5 text-xs text-muted"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
