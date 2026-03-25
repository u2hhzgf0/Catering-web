import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OccasionBadge() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, x: 100, y: -20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4, delay: 2.5 }}
          className="absolute top-24 right-6 z-50 hidden md:flex items-center"
        >
          <div className="relative bg-gradient-to-r from-primary-gold/20 to-primary-gold/5 backdrop-blur-md border border-primary-gold/30 rounded-full pl-4 pr-10 py-2 shadow-[0_4px_24px_rgba(212,168,83,0.2)]">
            <Link to="/occasions/diwali" className="flex items-center gap-2 group">
              <Sparkles size={16} className="text-primary-gold animate-pulse" />
              <span className="font-sans text-[12px] font-bold tracking-wider text-warm-cream group-hover:text-primary-gold transition-colors">
                DIWALI SPECIAL MENU
              </span>
            </Link>
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#808080] hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
