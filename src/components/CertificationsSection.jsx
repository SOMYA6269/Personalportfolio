import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

function CertificationsSection({ certifications }) {
  return (
    <section id="certifications">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Proof of learning across cloud, backend, and developer tooling."
          description="A few certifications and programs that strengthened my technical foundations."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {certifications.map((certification, index) => {
            const Icon = certification.icon;

            return (
              <motion.article
                key={certification.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -5 }}
                className="glass-panel rounded-[1.7rem] p-5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-orange/35 via-accent-purple/20 to-accent-blue/30">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="mt-4 text-base font-semibold">{certification.title}</h3>
                <p className="mt-2 text-sm text-muted">{certification.issuer}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CertificationsSection;
