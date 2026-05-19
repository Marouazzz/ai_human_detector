import { motion } from 'framer-motion';

export default function AmbientParticles() {
  const shapes = [
    { color: '#F9D923', type: 'diamond' },
    { color: '#17B8E8', type: 'circle' },
    { color: '#C0392B', type: 'diamond' },
    { color: '#F9D923', type: 'circle' },
  ];

  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => {
        const shape = shapes[i % shapes.length];
        const size = 3 + Math.random() * 5;
        const duration = 8 + Math.random() * 12;
        const isDiamond = shape.type === 'diamond';

        return (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: size,
              height: size,
              background: shape.color,
              transform: isDiamond ? 'rotate(45deg)' : undefined,
              borderRadius: isDiamond ? '1px' : '50%',
              opacity: 0,
              boxShadow: `0 0 ${size * 2}px ${shape.color}`,
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, (Math.random() - 0.5) * 40, 0],
              opacity: [0, 0.7, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * duration,
            }}
          />
        );
      })}
    </>
  );
}
