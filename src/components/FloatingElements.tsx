import { useState, useEffect } from 'react';
import { MessageCircle, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export function FloatingElements() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isHoveringWhatsapp, setIsHoveringWhatsapp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* WhatsApp Button */}
      <div className="fixed bottom-24 md:bottom-6 right-6 z-[998] flex items-center gap-4">
        <AnimatePresence>
          {isHoveringWhatsapp && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-charcoal text-warm-cream font-sans text-sm px-4 py-2 rounded-lg shadow-card hidden md:block"
            >
              Chat with us on WhatsApp
            </motion.div>
          )}
        </AnimatePresence>
        
        <a
          href="https://wa.me/441234567890?text=Hi%20Harin%20Curry%20House,%20I%20would%20like%20to%20inquire%20about%20your%20catering%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 relative group"
          onMouseEnter={() => setIsHoveringWhatsapp(true)}
          onMouseLeave={() => setIsHoveringWhatsapp(false)}
        >
          <MessageCircle size={28} className="text-white fill-white" />
          <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />
        </a>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-[150px] md:bottom-[90px] right-6 z-[998] w-11 h-11 bg-primary-gold/15 border border-primary-gold/30 rounded-full flex items-center justify-center text-primary-gold hover:bg-primary-gold/25 hover:border-primary-gold/50 transition-colors duration-300"
            aria-label="Back to top"
          >
            <ChevronUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
