import { motion } from 'framer-motion';
import { GraduationCap, ClipboardList, Briefcase, Building2, FlaskConical } from 'lucide-react';

const users = [
  {
    icon: GraduationCap,
    letter: 'S',
    title: 'Students',
    desc: 'Verify your own work and understand the line between assistance and authorship',
    accent: '#F9D923',
  },
  {
    icon: ClipboardList,
    letter: 'E',
    title: 'Educators',
    desc: 'Keep academic integrity front and center without slowing down your workflow',
    accent: '#17B8E8',
  },
  {
    icon: Briefcase,
    letter: 'P',
    title: 'Professionals',
    desc: 'Ensure every piece of content you publish is authentically yours',
    accent: '#C0392B',
  },
  {
    icon: Building2,
    letter: 'C',
    title: 'Companies',
    desc: 'Integrate via API and scale detection across your entire content pipeline',
    accent: '#F9D923',
  },
  {
    icon: FlaskConical,
    letter: 'R',
    title: 'Researchers',
    desc: 'Study AI writing patterns and contribute to the science of detection.',
    accent: '#17B8E8',
  },
];

export default function UserTypes() {
  return (
    <section id='users' className='relative py-32 px-6 overflow-hidden'>
      {/* Background texture */}
      <div
        className='absolute inset-0 opacity-[0.02]'
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #F9D923 0px, #F9D923 1px, transparent 1px, transparent 48px)',
        }}
      />

      <div className='max-w-6xl mx-auto relative'>
        {/* Header */}
        <motion.div
          className='mb-20'
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div
            className='text-xs font-black tracking-widest uppercase mb-5'
            style={{ color: '#17B8E8', fontFamily: "'Anton', sans-serif" }}
          >
            — Built For —
          </div>
          <h2
            className='text-6xl font-black leading-none'
            style={{ color: '#E8ECEC', fontFamily: "'Anton', sans-serif" }}
          >
            EVERY
            <br />
            <span style={{ color: '#F9D923' }}>WRITER.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
          {users.map((user, i) => {
            const Icon = user.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, boxShadow: `0 16px 40px ${user.accent}18` }}
                className='relative group cursor-default'
                style={{
                  background: 'rgba(16,18,20,0.85)',
                  border: `1px solid rgba(232,236,236,0.06)`,
                  borderTop: `2px solid ${user.accent}`,
                  padding: '28px 20px',
                  backdropFilter: 'blur(12px)',
                  transition: 'all 0.3s',
                }}
              >
                {/* Letter stamp */}
                <div
                  className='absolute top-3 right-4 font-black opacity-[0.06] group-hover:opacity-[0.12] transition-opacity select-none'
                  style={{
                    color: user.accent,
                    fontFamily: "'Anton', sans-serif",
                    fontSize: '3rem',
                    lineHeight: 1,
                  }}
                >
                  {user.letter}
                </div>

                <Icon
                  size={18}
                  style={{ color: user.accent }}
                  className='mb-5'
                  strokeWidth={1.5}
                />
                <h3
                  className='font-black text-sm mb-2 tracking-widest uppercase'
                  style={{ color: user.accent, fontFamily: "'Anton', sans-serif" }}
                >
                  {user.title}
                </h3>
                <p className='text-xs leading-relaxed' style={{ color: '#8a9ba8' }}>
                  {user.desc}
                </p>

                {/* Hover bottom bar */}
                <div
                  className='absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300'
                  style={{ background: user.accent }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
