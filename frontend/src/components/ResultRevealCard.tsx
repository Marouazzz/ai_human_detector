import { motion } from 'framer-motion';
import { Bot, PenLine } from 'lucide-react';

export default function ResultRevealCard({ result }: any) {
  const isAI = result.label === 'AI';
  const aiPercent = Math.round((result.prob_ai ?? 0) * 100);
  const humanPercent = Math.round((result.prob_human ?? 0) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
      className='relative overflow-hidden'
      style={{
        background: isAI ? 'rgba(192,57,43,0.06)' : 'rgba(23,184,232,0.06)',
        border: `1px solid ${isAI ? 'rgba(192,57,43,0.5)' : 'rgba(23,184,232,0.5)'}`,
        borderTop: `2px solid ${isAI ? '#C0392B' : '#17B8E8'}`,
        padding: '32px',
      }}
    >
      {/* Corner accents */}
      <span className='absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2' style={{ borderColor: isAI ? '#C0392B' : '#17B8E8' }} />
      <span className='absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2' style={{ borderColor: isAI ? '#C0392B' : '#17B8E8' }} />

      {/* Badge */}
      <motion.div
        className='absolute top-0 right-0 px-8 py-1 text-xs font-black tracking-widest uppercase'
        style={{
          background: isAI ? '#C0392B' : '#17B8E8',
          color: isAI ? '#E8ECEC' : '#101214',
          fontFamily: "'Anton', sans-serif",
          clipPath: 'polygon(10px 0%, 100% 0%, 100% 100%, 0% 100%)',
        }}
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {isAI ? 'AI Detected' : 'Human'}
      </motion.div>

      {/* Verdict */}
      <div className='flex items-center gap-4 mb-8'>
        <motion.div
          className='w-12 h-12 flex items-center justify-center flex-shrink-0'
          style={{
            background: isAI ? 'rgba(192,57,43,0.15)' : 'rgba(23,184,232,0.15)',
            border: `1px solid ${isAI ? 'rgba(192,57,43,0.3)' : 'rgba(23,184,232,0.3)'}`,
          }}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
        >
          {isAI
            ? <Bot size={22} style={{ color: '#C0392B' }} strokeWidth={1.5} />
            : <PenLine size={22} style={{ color: '#17B8E8' }} strokeWidth={1.5} />
          }
        </motion.div>
        <div>
          <p
            className='text-3xl font-black tracking-wide'
            style={{ color: '#E8ECEC', fontFamily: "'Anton', sans-serif" }}
          >
            {isAI ? 'AI-Generated' : 'Human Written'}
          </p>
          <p className='text-xs mt-1' style={{ color: '#8a9ba8' }}>
            Analysis complete : confidence score below
          </p>
        </div>
      </div>

      {/* Score bar */}
      <div className='space-y-3'>
        <div className='flex justify-between text-xs font-black tracking-widest uppercase' style={{ fontFamily: "'Anton', sans-serif" }}>
          <span style={{ color: '#C0392B' }}>AI {aiPercent}%</span>
          <span style={{ color: '#17B8E8' }}>Human  {humanPercent}%</span>
        </div>

        {/* Bar track */}
        <div
          className='relative h-3 w-full overflow-hidden'
          style={{ background: 'rgba(232,236,236,0.06)', border: '1px solid rgba(232,236,236,0.08)' }}
        >
          <motion.div
            className='absolute left-0 top-0 h-full'
            style={{ background: '#C0392B' }}
            initial={{ width: 0 }}
            animate={{ width: `${aiPercent}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          />
          <motion.div
            className='absolute right-0 top-0 h-full'
            style={{ background: '#17B8E8' }}
            initial={{ width: 0 }}
            animate={{ width: `${humanPercent}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          />
          <motion.div
            className='absolute top-0 bottom-0 w-[1px]'
            style={{ left: `${aiPercent}%`, background: '#F9D923', boxShadow: '0 0 6px #F9D923' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          />
        </div>

        {/* Confidence label */}
        <motion.div
          className='flex items-center gap-2 mt-4'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div
            className='px-3 py-1.5 text-xs font-black tracking-wider uppercase'
            style={{
              background: isAI ? 'rgba(192,57,43,0.12)' : 'rgba(23,184,232,0.12)',
              border: `1px solid ${isAI ? 'rgba(192,57,43,0.4)' : 'rgba(23,184,232,0.4)'}`,
              color: isAI ? '#C0392B' : '#17B8E8',
              fontFamily: "'Anton', sans-serif",
            }}
          >
            {Math.max(aiPercent, humanPercent)}% Confidence
          </div>
         
        </motion.div>
      </div>
    </motion.div>
  );
}
