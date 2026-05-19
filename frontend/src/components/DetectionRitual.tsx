import { motion } from 'framer-motion';

const steps = [
  { label: 'Tokenizing Input', color: '#F9D923' },
  { label: 'Running Inference', color: '#17B8E8' },
  { label: 'Scoring Output', color: '#C0392B' },
];

export default function DetectionRitual() {
  return (
    <div className='py-8 space-y-5'>
      {/* Scanning bars */}
      {[0, 0.2, 0.4].map((delay, i) => (
        <div key={i} className='relative h-[1px] overflow-hidden' style={{ background: 'rgba(232,236,236,0.06)' }}>
          <motion.div
            className='absolute top-0 left-0 h-full w-28'
            style={{
              background: `linear-gradient(90deg, transparent, ${steps[i].color}, transparent)`,
              boxShadow: `0 0 8px ${steps[i].color}`,
            }}
            animate={{ x: ['-112px', '110%'] }}
            transition={{ duration: 1.8, repeat: Infinity, delay, ease: 'easeInOut' }}
          />
        </div>
      ))}

      {/* Status row */}
      <div className='flex items-center justify-between mt-5'>
        <div className='flex items-center gap-3'>
          {/* Step labels */}
          <div className='flex gap-4'>
            {steps.map((s, i) => (
              <motion.span
                key={i}
                className='text-[10px] font-black tracking-widest uppercase'
                style={{ color: s.color, fontFamily: "'Anton', sans-serif", opacity: 0.7 }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.3 }}
              >
                {s.label}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Dot loader */}
        <div className='flex gap-1.5'>
          {[0, 0.15, 0.3].map((d, i) => (
            <motion.div
              key={i}
              className='w-1.5 h-1.5'
              style={{ background: '#17B8E8', transform: 'rotate(45deg)' }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: d }}
            />
          ))}
        </div>
      </div>

      {/* Analysis label */}
      <div className='flex items-center gap-2'>
        <motion.div
          className='w-1 h-4'
          style={{ background: '#F9D923' }}
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
        <span
          className='text-xs font-black tracking-widest uppercase'
          style={{ color: '#F9D923', fontFamily: "'Anton', sans-serif" }}
        >
          Analysis in Progress
        </span>
      </div>
    </div>
  );
}
