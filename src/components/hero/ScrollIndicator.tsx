import { motion } from 'motion/react';

export function ScrollIndicator() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
    >
      <div className="w-[28px] h-[44px] rounded-full border border-primary-gold/50 flex justify-center p-1 bg-rich-black/50 backdrop-blur-sm">
        <div className="w-1.5 h-1.5 rounded-full bg-primary-gold animate-[scroll-bounce_1.5s_infinite]" />
      </div>
      <span className="font-sans text-[11px] uppercase tracking-widest text-[#6A6A6A]">Scroll to explore</span>
    </motion.div>
  );
}
