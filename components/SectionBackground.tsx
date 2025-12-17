import { MotionConfig, useReducedMotion, motion } from 'framer-motion';

export default function SectionBackground({ section }: { section: 'hero' | 'experience' | 'projects' | 'capabilities' }) {
  const prefersReduced = useReducedMotion();
  const variants = {
    initial: { opacity: 0 },
    enter: { opacity: 1, transition: { duration: 0.6 } }
  };
  return (
    <MotionConfig reducedMotion={prefersReduced ? 'always' : 'never'}>
      <motion.div
        initial="initial"
        whileInView="enter"
        viewport={{ once: true, margin: '-10%' }}
        variants={variants}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background:
            section === 'hero'
              ? 'radial-gradient(800px circle at 20% 10%, rgba(92,255,199,0.08), transparent), linear-gradient(180deg, rgba(21,21,28,0.6), transparent)'
              : section === 'experience'
              ? 'linear-gradient(180deg, rgba(21,21,28,0.5), transparent)'
              : section === 'projects'
              ? 'radial-gradient(1000px circle at 80% 30%, rgba(92,255,199,0.06), transparent)'
              : 'linear-gradient(180deg, rgba(255,255,255,0.35), transparent)'
        }}
      />
    </MotionConfig>
  );
}
