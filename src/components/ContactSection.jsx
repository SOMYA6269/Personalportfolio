import { useState } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { socials } from "../data/portfolioData";

function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something elegant, fast, and genuinely useful."
          description="Open to internships, backend roles, frontend opportunities, and collaborations around scalable products and AI-inspired solutions."
        />

        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-[1.7rem] p-6"
          >
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-muted">Name</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-sm text-text outline-none transition focus:border-accent-blue"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-muted">Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-sm text-text outline-none transition focus:border-accent-blue"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm text-muted">Message</span>
                <textarea
                  rows="6"
                  placeholder="Tell me about your project or role."
                  className="w-full rounded-[1rem] border border-border bg-white/5 px-4 py-3 text-sm text-text outline-none transition focus:border-accent-purple"
                />
              </label>
              <button type="submit" className="primary-button">
                Send Message
                <Send className="ml-2" size={16} />
              </button>
              {isSubmitted && (
                <p className="text-sm text-emerald-400">
                  Thanks for reaching out. Connect this form to EmailJS, Formspree, or your preferred backend when you are ready.
                </p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="glass-panel flex flex-col justify-between rounded-[1.7rem] p-6"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-muted">Reach out</p>
              <h3 className="mt-4 text-2xl font-semibold">Available for opportunities worldwide.</h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                Whether you need a backend developer, a frontend contributor, or a student developer with
                strong product energy, I'd love to hear from you.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <a href="mailto:modisomy62@gmail.com" className="block text-base font-medium text-text">
                modisomy62@gmail.com
              </a>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-4 py-3 text-sm text-text transition hover:-translate-y-1 hover:bg-white/10"
                    >
                      <Icon size={16} />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
