import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FileCheck2, FileText, Loader2, Zap, Upload, X } from 'lucide-react';
import { detectText, detectFile } from '../utils/api-call';
import ResultRevealCard from './ResultRevealCard';
import DetectionRitual from './DetectionRitual';

export default function FileUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) { setFile(dropped); setResult(null); setError(null); }
  };
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) { setFile(e.target.files[0]); setResult(null); setError(null); }
  };

  const isPDF = (f: File | null) => f?.name.toLowerCase().endsWith('.pdf') ?? false;

  const handleFileCheck = async () => {
    if (!file) return;
    setError(null); setResult(null);
    if (isPDF(file)) {
      setExtracting(true);
      await new Promise(r => setTimeout(r, 300));
    }
    setLoading(true); setExtracting(false);
    try { setResult(await detectFile(file)); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  };

  const handleTextAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true); setError(null); setResult(null);
    try { setResult(await detectText(text)); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  };

  return (
    <section
      id='analyze'
      className='relative min-h-screen py-36 px-6 flex flex-col items-center justify-center overflow-hidden'
    >
      <div className='max-w-5xl w-full mx-auto'>
        <motion.div
          className='text-center mb-20'
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >


          <h2
            className='text-6xl md:text-7xl font-black mb-5 leading-none'
            style={{ color: '#E8ECEC', fontFamily: "'Anton', sans-serif", letterSpacing: '-0.01em' }}
          >
            CHECK YOUR{' '}
            <span className='relative inline-block' style={{ color: '#F9D923' }}>
              CONTENT
              <motion.span
                className='absolute -bottom-1 left-0 right-0 h-[2px]'
                style={{ background: '#C0392B' }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              />
            </span>
          </h2>
          <p className='text-base' style={{ color: '#8a9ba8' }}>
            Upload a file or paste text we'll expose what machines wrote :)
          </p>
        </motion.div>

        {/* Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>

          {/* ── File Upload ── */}
          <motion.div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className='relative cursor-pointer'
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            style={{
              background: isDragging ? 'rgba(249,217,35,0.06)' : 'rgba(16,18,20,0.8)',
              border: `1px dashed ${isDragging ? '#F9D923' : 'rgba(249,217,35,0.25)'}`,
              padding: '48px 32px',
              transition: 'all 0.2s',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Corner accents */}
            <span className='absolute top-0 left-0 w-5 h-5 border-t border-l' style={{ borderColor: '#17B8E8' }} />
            <span className='absolute top-0 right-0 w-5 h-5 border-t border-r' style={{ borderColor: '#17B8E8' }} />
            <span className='absolute bottom-0 left-0 w-5 h-5 border-b border-l' style={{ borderColor: '#17B8E8' }} />
            <span className='absolute bottom-0 right-0 w-5 h-5 border-b border-r' style={{ borderColor: '#17B8E8' }} />

            <div className='flex flex-col items-center justify-center min-h-[260px]'>
              <AnimatePresence mode='wait'>
                {!file ? (
                  <motion.div
                    key='empty'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className='text-center'
                  >
                    <motion.div
                      animate={{ y: isDragging ? -10 : [0, -5, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className='flex justify-center mb-5'
                    >
                      <Upload size={36} style={{ color: isDragging ? '#F9D923' : '#8a9ba8' }} strokeWidth={1} />
                    </motion.div>
                    <p
                      className='text-xl font-black mb-2 tracking-widest'
                      style={{ color: '#F9D923', fontFamily: "'Anton', sans-serif" }}
                    >
                      DROP FILE HERE
                    </p>
                    <p className='text-xs mb-8' style={{ color: '#8a9ba8' }}>or</p>
                    <label>
                      <input type='file' onChange={handleFileSelect} accept='.txt,.pdf' className='hidden' />
                      <motion.span
                        whileHover={{ scale: 1.04, boxShadow: '0 0 16px rgba(23,184,232,0.3)' }}
                        whileTap={{ scale: 0.96 }}
                        className='inline-block px-10 py-2.5 font-black text-xs tracking-widest uppercase cursor-pointer'
                        style={{
                          background: 'transparent',
                          border: '1px solid #17B8E8',
                          color: '#17B8E8',
                          fontFamily: "'Anton', sans-serif",
                          clipPath: 'polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)',
                        }}
                      >
                        Browse Files
                      </motion.span>
                    </label>
                    <p className='text-xs mt-5' style={{ color: '#8a9ba8' }}>TXT · PDF</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key='file'
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className='text-center w-full'
                  >
                    {file.name.endsWith('.pdf')
                      ? <FileText size={36} className='mb-3 mx-auto' style={{ color: '#F9D923' }} strokeWidth={1.5} />
                      : <FileCheck2 size={36} className='mb-3 mx-auto' style={{ color: '#F9D923' }} strokeWidth={1.5} />
                    }
                    <p className='text-sm font-bold mb-1' style={{ color: '#E8ECEC' }}>{file.name}</p>
                    <p className='text-xs mb-4' style={{ color: '#8a9ba8' }}>{(file.size / 1024).toFixed(1)} KB</p>

                    {isPDF(file) && (
                      <span
                        className='inline-block px-3 py-1 text-xs font-bold mb-5 tracking-wider'
                        style={{ background: 'rgba(23,184,232,0.08)', border: '1px solid rgba(23,184,232,0.3)', color: '#17B8E8' }}
                      >
                        PDF — auto text extraction
                      </span>
                    )}

                    {extracting && (
                      <div className='flex items-center justify-center gap-2 mb-4' style={{ color: '#17B8E8' }}>
                        <Loader2 size={13} className='animate-spin' />
                        <span className='text-xs font-bold tracking-wider'>EXTRACTING PDF TEXT…</span>
                      </div>
                    )}

                    <div className='flex gap-3 justify-center mt-2'>
                      <motion.button
                        whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(249,217,35,0.35)' }}
                        whileTap={{ scale: 0.96 }}
                        onClick={handleFileCheck}
                        disabled={loading}
                        className='px-10 py-2.5 font-black text-xs tracking-widest uppercase disabled:opacity-40'
                        style={{
                          background: '#F9D923',
                          color: '#101214',
                          fontFamily: "'Anton', sans-serif",
                          clipPath: 'polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)',
                        }}
                      >
                        Analyze
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => { setFile(null); setResult(null); setError(null); }}
                        className='px-4 py-2.5 flex items-center gap-1.5 font-black text-xs tracking-widest uppercase'
                        style={{
                          background: 'transparent',
                          border: '1px solid rgba(192,57,43,0.4)',
                          color: '#C0392B',
                          fontFamily: "'Anton', sans-serif",
                        }}
                      >
                        <X size={12} /> Clear
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ── Text Area ── */}
          <motion.div
            className='flex flex-col'
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <label
              className='text-xs font-black tracking-widest uppercase mb-3'
              style={{ color: '#F9D923', fontFamily: "'Anton', sans-serif" }}
            >
              Paste Your Text
            </label>
            <div className='relative flex-1'>
              <motion.textarea
                className='w-full outline-none resize-none font-mono text-sm'
                placeholder='Paste your content here...'
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{
                  background: 'rgba(16,18,20,0.85)',
                  border: '1px solid rgba(249,217,35,0.15)',
                  color: '#E8ECEC',
                  padding: '20px',
                  height: '100%',
                  minHeight: '260px',
                  backdropFilter: 'blur(12px)',
                  caretColor: '#F9D923',
                  borderRadius: 0,
                }}
                whileFocus={{
                  borderColor: 'rgba(249,217,35,0.5)',
                  boxShadow: '0 0 20px rgba(249,217,35,0.08)',
                } as any}
              />
              {text.length > 0 && (
                <span
                  className='absolute bottom-3 right-4 text-xs font-mono'
                  style={{ color: '#8a9ba8' }}
                >
                  {text.length} chars
                </span>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 24px rgba(249,217,35,0.3)' }}
              whileTap={{ scale: 0.98 }}
              onClick={handleTextAnalyze}
              disabled={loading || !text.trim()}
              className='mt-4 w-full py-4 font-black text-sm tracking-widest uppercase disabled:opacity-40 flex items-center justify-center gap-2'
              style={{
                background: 'linear-gradient(90deg, #C0392B 0%, #F9D923 100%)',
                color: '#101214',
                fontFamily: "'Anton', sans-serif",
                clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
              }}
            >
             
              Analyze
            </motion.button>
          </motion.div>
        </div>

        {/* ── Results ── */}
        <div className='mt-10'>
          {loading && <DetectionRitual />}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className='flex items-center gap-3 px-6 py-4 mt-4 font-bold text-xs tracking-wide'
              style={{
                background: 'rgba(192,57,43,0.08)',
                border: '1px solid rgba(192,57,43,0.4)',
                color: '#e05a4a',
              }}
            >
              ⚠ {error}
            </motion.div>
          )}
          {result && <ResultRevealCard result={result} />}
        </div>
      </div>
    </section>
  );
}
