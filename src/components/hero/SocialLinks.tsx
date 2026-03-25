import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export function SocialLinks() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="hidden lg:flex flex-col items-center gap-6 absolute left-8 top-1/2 -translate-y-1/2 z-20"
    >
      <div className="w-[1px] h-16 bg-white/10" />
      
      <a href="#" className="text-[#808080] hover:text-primary-gold transition-colors duration-300 hover:scale-110">
        <Instagram size={18} />
      </a>
      <a href="#" className="text-[#808080] hover:text-primary-gold transition-colors duration-300 hover:scale-110">
        <Facebook size={18} />
      </a>
      <a href="#" className="text-[#808080] hover:text-primary-gold transition-colors duration-300 hover:scale-110">
        <Twitter size={18} />
      </a>
      
      <div className="w-[1px] h-16 bg-white/10" />
      <span className="font-sans text-[11px] tracking-[0.2em] text-[#808080] uppercase -rotate-90 mt-12 whitespace-nowrap">
        Follow Us
      </span>
    </motion.div>
  );
}
