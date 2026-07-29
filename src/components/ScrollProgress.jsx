import { motion, useScroll, useSpring } from 'framer-motion';

// Thin reading-progress rail pinned to the top of the viewport.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-[#ff2a2a] via-red-400 to-white shadow-[0_0_12px_rgba(255,42,42,0.6)]"
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;
