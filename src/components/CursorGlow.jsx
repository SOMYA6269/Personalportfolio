import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

function CursorGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const x = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.3 });
  const y = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.3 });

  useEffect(() => {
    const handleMove = (event) => {
      mouseX.set(event.clientX - 160);
      mouseY.set(event.clientY - 160);
    };

    window.addEventListener("pointermove", handleMove);

    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.26)_0%,rgba(56,189,248,0.18)_35%,rgba(0,0,0,0)_72%)] blur-3xl md:block"
      style={{ x, y }}
    />
  );
}

export default CursorGlow;
