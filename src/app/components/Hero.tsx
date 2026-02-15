import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 bg-[#f5f1e8] relative overflow-hidden pt-24">
      {/* Decorative newspaper borders */}
      <div className="absolute inset-0 border-8 border-black pointer-events-none" />
      <div className="absolute inset-4 border-2 border-black pointer-events-none" />
      
      {/* Vertical side text - Hidden on mobile */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="hidden md:block absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 writing-mode-vertical text-xl lg:text-2xl tracking-widest"
        style={{ fontFamily: "'Playfair Display', serif", writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        DATA ENGINEER
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="hidden md:block absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 writing-mode-vertical text-xl lg:text-2xl tracking-widest"
        style={{ fontFamily: "'Playfair Display', serif", writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        2026 EDITION
      </motion.div>

      <div className="max-w-4xl mx-auto text-center z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 md:mb-6 border-4 md:border-8 border-black bg-black inline-block p-4 md:p-6 max-w-full"
        >
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-[#f5f1e8] tracking-tight break-words" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
            PUVINTHAR
          </h1>
        </motion.div>
        
        <br />

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 md:mb-8 border-2 md:border-4 border-black bg-[#f5f1e8] inline-block p-4 md:p-6 max-w-full"
        >
          <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl tracking-tight break-words" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
            STEPHEN
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8 border-l-4 border-black pl-4 md:pl-6 text-left md:text-justify max-w-2xl mx-auto"
        >
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            <span className="float-left text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.8] mr-3 mt-1 md:mt-2 font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>V</span>
            ersatile Data Engineer experienced in bridging the gap between raw data and scalable AI solutions. Expertise lies in building automated ETL frameworks, containerizing applications with Docker, and implementing RAG-based architectures to solve complex business problems.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6 flex justify-center gap-8 text-sm"
        >
          <div className="border-2 border-black px-4 py-2 bg-white">
            <span style={{ fontFamily: "'Old Standard TT', serif" }}>📍 Chennai, India</span>
          </div>
          <div className="border-2 border-black px-4 py-2 bg-white">
            <span style={{ fontFamily: "'Old Standard TT', serif" }}>🎓 CGPA: 8.3/10</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <button 
            onClick={scrollToProjects}
            className="px-8 py-3 border-4 border-black bg-black text-[#f5f1e8] hover:bg-[#f5f1e8] hover:text-black transition-all text-xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            VIEW PROJECTS
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 border-4 border-black bg-[#f5f1e8] text-black hover:bg-black hover:text-[#f5f1e8] transition-all text-xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            CONTACT ME
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16"
        >
          <button 
            onClick={scrollToProjects}
            className="text-black hover:scale-110 transition-transform"
            aria-label="Scroll down"
          >
            <ArrowDown size={32} strokeWidth={3} />
          </button>
        </motion.div>

        {/* Decorative element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute top-16 right-4 sm:top-24 sm:right-24 w-20 h-20 sm:w-24 sm:h-24 border-4 border-red-700 bg-red-700 flex items-center justify-center text-[#f5f1e8] rotate-12 z-20"
        >
          <div className="text-center">
            <div className="text-[10px] sm:text-xs tracking-widest">CLASS OF</div>
            <div className="text-2xl sm:text-3xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>2026</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
