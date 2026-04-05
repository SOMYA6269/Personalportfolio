import { motion } from "framer-motion";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mb-10 max-w-2xl"
    >
      <span className="section-tag">{eyebrow}</span>
      <h2 className="mt-4 text-[1.9rem] font-semibold tracking-tight sm:text-[2.2rem]">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{description}</p>
    </motion.div>
  );
}

export default SectionHeading;
