import { motion } from 'framer-motion';
import AmbientParticles from './AmbientParticles';

export default function AtmosphericBackground() {
  return (
    <div className='fixed inset-0 pointer-events-none z-0 overflow-hidden'>
      {/* Base dark charcoal */}
      <div className='absolute inset-0' style={{ background: '#1a1d20' }} />

      {/* Comic halftone dot pattern */}
      <div
        className='absolute inset-0 opacity-10'
        style={{
          backgroundImage: 'radial-gradient(circle, #F9D923 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Diagonal speed lines — top left */}
      <svg className='absolute inset-0 w-full h-full opacity-5' xmlns='http://www.w3.org/2000/svg'>
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1={-200 + i * 120}
            y1='0'
            x2={i * 120 + 400}
            y2='100%'
            stroke='#F9D923'
            strokeWidth='1'
          />
        ))}
      </svg>

      {/* Large cyan glow — top right */}
      <div
        className='absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full opacity-10'
        style={{
          background: 'radial-gradient(circle, #17B8E8 0%, transparent 70%)',
        }}
      />

      {/* Red glow — bottom left */}
      <div
        className='absolute -bottom-40 -left-20 w-[600px] h-[600px] rounded-full opacity-10'
        style={{
          background: 'radial-gradient(circle, #C0392B 0%, transparent 70%)',
        }}
      />

      {/* Yellow accent strip */}
      <motion.div
        className='absolute top-0 left-0 right-0 h-1'
        style={{ background: 'linear-gradient(90deg, #C0392B, #F9D923, #17B8E8)' }}
        animate={{ scaleX: [0, 1] }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      <AmbientParticles />
    </div>
  );
}
