import { motion } from "framer-motion";

const chips = ["Python", "React", "AI", "APIs", "Automation"];

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <div className="absolute inset-0 rounded-[2.25rem] bg-gradient-to-br from-accent-purple/30 via-accent-blue/15 to-transparent blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.12 }}
        className="glass-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-5"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]" />
        <div className="relative grid gap-4">
          <div className="grid gap-4 md:grid-cols-[0.86fr_1.14fr]">
            <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/40 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Profile</p>
                  <p className="mt-2 text-base font-semibold text-white">Somya Modi</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-muted">
                  AI-ready
                </span>
              </div>

              <div className="relative mt-4 flex h-[230px] items-end justify-center overflow-hidden rounded-[1.4rem] bg-[radial-gradient(circle_at_50%_20%,rgba(130,75,255,0.35),rgba(8,15,32,0.96)_62%)]">
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-8 h-28 w-28 rounded-full bg-gradient-to-br from-accent-purple/80 to-accent-blue/75 blur-[2px]"
                />
                <div className="absolute top-12 h-24 w-24 rounded-full bg-[#f3d0bc]" />
                <div className="absolute top-9 h-28 w-28 rounded-full bg-[#261d5a]" />
                <div className="absolute bottom-8 h-32 w-36 rounded-t-[60px] bg-gradient-to-b from-[#151f4f] to-[#0c1232]" />
                <div className="absolute bottom-12 right-[18%] h-14 w-20 rotate-[-12deg] rounded-lg border border-white/10 bg-slate-200/90 shadow-[0_10px_30px_rgba(96,165,250,0.25)]" />
                <div className="absolute bottom-10 right-[12%] h-2 w-24 rotate-[-10deg] rounded-full bg-slate-800" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-muted">About</p>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-muted">
                    2026
                  </span>
                </div>
                <div className="mt-4 rounded-[1.3rem] border border-white/10 bg-[#0b1226]/90 p-4">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ml-auto text-[10px] text-muted">somya.dev</span>
                  </div>
                  <div className="rounded-xl bg-white/5 px-3 py-2 text-xs text-muted">
                    &gt; backend engineer with product-minded frontend execution
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Computer Science student focused on premium-looking interfaces, dependable APIs,
                    and modern portfolio-quality product work.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-muted">Projects</p>
                  <p className="mt-2 text-2xl font-semibold text-white">03</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-accent-blue">
                    Featured
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-muted">Experience</p>
                  <p className="mt-2 text-2xl font-semibold text-white">01</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-accent-purple">
                    Internship
                  </p>
                </div>
              </div>

              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/45 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Core stack</p>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] text-muted">
                    Balanced
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {chips.map((chip) => (
                    <motion.span
                      key={chip}
                      whileHover={{ y: -2 }}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-muted"
                    >
                      {chip}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default HeroVisual;
