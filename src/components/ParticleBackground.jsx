import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: 6 + (index % 4) * 4,
  left: `${5 + (index * 5.2) % 92}%`,
  top: `${8 + (index * 7.7) % 82}%`,
  duration: 9 + (index % 5) * 2,
  delay: index * 0.35,
}));

function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/60 shadow-[0_0_30px_rgba(99,102,241,0.65)]"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -22, 0, 16, 0],
            x: [0, 10, -8, 6, 0],
            opacity: [0.15, 0.7, 0.25, 0.55, 0.18],
            scale: [1, 1.2, 0.95, 1.15, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

export default ParticleBackground;
