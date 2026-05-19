import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [

    { label: 'Analyze', id: 'analyze', scroll: true },
    { label: 'For Everyone', id: 'users', scroll: true },
    { label: 'Documentation', id: 'documentation', scroll: false, href: '/research-paper.pdf' },
  ];

  const handleNav = (item: typeof navItems[0]) => {
    if (item.scroll) {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(item.href, '_blank');
    }
  };

  return (
    <motion.nav
      className='fixed top-0 left-0 right-0 z-50'
      style={{
        background: scrolled
          ? 'rgba(16, 18, 20, 0.97)'
          : 'rgba(16, 18, 20, 0.5)',
        borderBottom: `1px solid ${scrolled ? 'rgba(249,217,35,0.4)' : 'rgba(249,217,35,0.15)'}`,
        backdropFilter: 'blur(20px)',
        transition: 'background 0.4s, border-color 0.4s',
      }}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top accent stripe */}
      <div
        className='absolute top-0 left-0 right-0 h-[2px]'
        style={{ background: 'linear-gradient(90deg, #C0392B 0%, #F9D923 50%, #17B8E8 100%)' }}
      />

      <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className='flex items-center gap-3 cursor-pointer select-none'
          onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div
            className='w-8 h-8 flex items-center justify-center font-black text-base'
            style={{
              background: '#F9D923',
              color: '#101214',
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            }}
          >
            V
          </div>
          <span
            className='font-black text-lg tracking-widest uppercase'
            style={{ color: '#E8ECEC', fontFamily: "'Anton', sans-serif", letterSpacing: '0.18em' }}
          >
            VALID<span style={{ color: '#F9D923' }}>EX</span>
          </span>
        </motion.div>

        {/* Nav Items */}
        <div className='hidden md:flex gap-8 items-center'>
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleNav(item)}
              className='text-xs font-bold tracking-widest uppercase relative group'
              style={{ color: '#8a9ba8', fontFamily: "'Anton', sans-serif", letterSpacing: '0.12em' }}
              whileHover={{ color: '#E8ECEC' }}
            >
              {item.label}
              {!item.scroll && (
                <span
                  className='inline-block w-1 h-1 rounded-full ml-1.5 mb-1 align-middle'
                  style={{ background: '#17B8E8' }}
                />
              )}
              <span
                className='absolute -bottom-1 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300'
                style={{ background: '#F9D923' }}
              />
            </motion.button>
          ))}
        </div>

      </div>
    </motion.nav>
  );
}
