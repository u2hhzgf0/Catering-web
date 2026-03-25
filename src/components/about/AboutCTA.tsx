import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutCTA() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-[#0F0F0F] to-[#1A1A2E] text-[#FFF8F0] overflow-hidden flex items-center justify-center min-h-[80vh]">
      
      {/* Background Particles (Spices) */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              backgroundColor: i % 2 === 0 ? '#D4A853' : '#E74C3C',
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              filter: `blur(${Math.random() * 2}px)`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* 3D Animated Plate (Simulated with CSS) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateX: 60 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
          className="relative w-48 h-48 mb-12"
          style={{ perspective: '1000px' }}
        >
          {/* Plate Base */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#D4A853] to-[#8B6508] shadow-[0_20px_50px_rgba(212,168,83,0.3)] border-4 border-[#FFF8F0]/10 transform-style-3d rotate-x-12" />
          
          {/* Inner Plate Rim */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-tl from-[#0F0F0F] to-[#1A1A2E] border border-[#D4A853]/50 shadow-inner" />
          
          {/* Steam Elements */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-full h-32 pointer-events-none">
            <motion.div 
              animate={{ y: [0, -20, 0], opacity: [0, 0.5, 0], scale: [1, 1.5, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[30%] bottom-0 w-8 h-24 bg-gradient-to-t from-white/20 to-transparent blur-xl rounded-full"
            />
            <motion.div 
              animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute left-[50%] bottom-0 w-12 h-32 bg-gradient-to-t from-white/20 to-transparent blur-xl rounded-full"
            />
            <motion.div 
              animate={{ y: [0, -15, 0], opacity: [0, 0.4, 0], scale: [1, 1.8, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute left-[70%] bottom-0 w-6 h-20 bg-gradient-to-t from-white/20 to-transparent blur-xl rounded-full"
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-[42px] md:text-[56px] lg:text-[72px] leading-[1.1] mb-6"
        >
          Ready to Taste the <br className="hidden md:block" />
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4A853] to-[#F3E5AB]">
            Harin Difference?
          </span>
        </motion.h2>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-[18px] md:text-[20px] text-[#FFF8F0]/70 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Let us bring the feast to your next celebration. Get a personalized quote in under 2 minutes.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto"
        >
          <Link 
            to="/get-quote"
            className="group relative w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#D4A853] text-[#0F0F0F] font-sans font-bold uppercase tracking-wider text-sm rounded-none overflow-hidden transition-transform hover:scale-105"
          >
            <span className="relative z-10">Get a Quote</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </Link>

          <Link 
            to="/menu"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 border border-[#D4A853]/50 text-[#FFF8F0] font-sans font-bold uppercase tracking-wider text-sm rounded-none hover:border-[#D4A853] hover:bg-[#D4A853]/10 transition-all"
          >
            <span>View Menu</span>
            <Calendar className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
