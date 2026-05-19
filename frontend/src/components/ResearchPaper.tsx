import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, BookOpen, FlaskConical, BarChart2 } from 'lucide-react';

const highlights = [

];

export default function ResearchPaper() {
  return (
    <section id='research' className='relative py-32 px-6 overflow-hidden'>
      {/* Subtle background */}
      <div
        className='absolute inset-0 opacity-[0.025]'
        style={{
          backgroundImage: 'radial-gradient(circle, #F9D923 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        className='absolute inset-0'
        style={{
          background: 'linear-gradient(160deg, rgba(249,217,35,0.03) 0%, transparent 40%, rgba(23,184,232,0.03) 100%)',
        }}
      />

      <div className='max-w-6xl mx-auto relative'>

        {/* Header */}
        <motion.div
          className='mb-20'
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div
            className='text-xs font-black tracking-widest uppercase mb-5'
            style={{ color: '#C0392B', fontFamily: "'Anton', sans-serif" }}
          >
            — Research —
          </div>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-8'>
            <h2
              className='text-6xl font-black leading-none'
              style={{ color: '#E8ECEC', fontFamily: "'Anton', sans-serif" }}
            >
              THE SCIENCE
              <br />
              <span style={{ color: '#F9D923' }}>BEHIND IT.</span>
            </h2>

          </div>
        </motion.div>



        {/* Paper CTA */}
        <motion.div
          className='relative overflow-hidden'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            background: 'rgba(16,18,20,0.9)',
            border: '1px solid rgba(249,217,35,0.2)',
          }}
        >
          {/* Left accent bar */}
          <div className='absolute left-0 top-0 bottom-0 w-[3px]' style={{ background: 'linear-gradient(180deg, #C0392B, #F9D923, #17B8E8)' }} />

          <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-10 pl-12'>
            <div className='flex items-start gap-5'>
              <div
                className='w-12 h-12 flex items-center justify-center flex-shrink-0'
                style={{
                  background: 'rgba(249,217,35,0.08)',
                  border: '1px solid rgba(249,217,35,0.2)',
                }}
              >
                <FileText size={20} style={{ color: '#F9D923' }} strokeWidth={1.5} />
              </div>
              <div>
                <p
                  className='text-xl font-black tracking-wide mb-1'
                  style={{ color: '#E8ECEC', fontFamily: "'Anton', sans-serif" }}
                >
                 Comparative Evaluation of Transformer Models for AI-Generated Text Detection in English and French
                </p>
                <p className='text-xs' style={{ color: '#8a9ba8' }}>
                  
                </p>
              </div>
            </div>

            <motion.a
              href='/research-paper.pdf'
              target='_blank'
              rel='noopener noreferrer'
              whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(249,217,35,0.35)' }}
              whileTap={{ scale: 0.96 }}
              className='inline-flex items-center gap-2 px-10 py-4 font-black text-sm tracking-widest uppercase flex-shrink-0'
              style={{
                background: '#F9D923',
                color: '#101214',
                fontFamily: "'Anton', sans-serif",
                clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
                textDecoration: 'none',
              }}
            >

              Read the Paper
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
