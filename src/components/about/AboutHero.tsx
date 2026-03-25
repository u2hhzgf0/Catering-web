import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function AboutHero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0F0F0F]">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(0.8) sepia(0.2)' }}
          ref={(el) => {
            if (el) el.playbackRate = 0.7;
          }}
        >
          {/* Placeholder video URL, ideally a slow-mo food prep video */}
          <source src="https://cdn.pixabay.com/video/2020/05/24/40061-424727144_large.mp4" type="video/mp4" />
        </video>
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4A853]/10 via-transparent to-[#D4A853]/10 mix-blend-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        {/* Breadcrumbs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 text-[12px] font-sans uppercase tracking-[3px] text-[#FFF8F0]/40 mb-8"
        >
          <span>Home</span>
          <span className="w-8 h-[1px] bg-[#D4A853]/50" />
          <span className="text-[#D4A853]">About Us</span>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#D4A853] text-sm md:text-base tracking-[0.2em] uppercase mb-6 font-medium"
        >
          ✦ OUR STORY ✦
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-serif text-[38px] md:text-[48px] lg:text-[72px] leading-[1.1] text-[#FFF8F0] mb-8 relative"
        >
          Where Every Dish <br className="hidden md:block" />
          Tells a <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4A853] to-[#F3E5AB] relative inline-block">
            Story
            {/* Animated handwritten circle */}
            <motion.svg
              viewBox="0 0 200 60"
              className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] pointer-events-none opacity-60"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeInOut" }}
            >
              <motion.path
                d="M10,30 C30,10 170,10 190,30 C210,50 30,50 10,30 Z"
                fill="none"
                stroke="#D4A853"
                strokeWidth="2"
                strokeDasharray="1 0"
                className="drop-shadow-[0_0_8px_rgba(212,168,83,0.5)]"
              />
            </motion.svg>
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-sans text-[16px] md:text-[18px] text-[#FFF8F0]/60 max-w-2xl font-normal leading-relaxed"
        >
          Born from passion, seasoned with tradition, served with love. For over 15 years.
        </motion.p>

        {/* Decorative Lines */}
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#D4A853]/20 to-transparent w-full max-w-[80vw] mx-auto -z-10"
        />
      </div>

      {/* Scroll Cue */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[#FFF8F0]/50 text-xs uppercase tracking-[0.2em] font-sans">
          Discover Our Journey
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-8 h-12 rounded-full border border-[#D4A853]/30 flex items-start justify-center p-2"
        >
          <motion.div 
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-[#D4A853]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
