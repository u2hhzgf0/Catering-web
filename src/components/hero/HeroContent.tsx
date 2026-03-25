import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, ChevronRight, Award } from 'lucide-react';

export function HeroContent() {
  return (
    <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-center px-6 lg:pl-20 pt-32 lg:pt-0">
      {/* Pre-Headline (Eyebrow) */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="h-[1px] w-12 bg-primary-gold/50 relative overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-primary-gold"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
        <span className="font-sans text-[12px] tracking-[0.3em] text-primary-gold uppercase font-semibold flex items-center gap-2">
          <Star size={10} className="fill-primary-gold" />
          Premium Catering
          <Star size={10} className="fill-primary-gold" />
        </span>
        <div className="h-[1px] w-12 bg-primary-gold/50 relative overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-primary-gold"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear", delay: 0.75 }}
          />
        </div>
      </motion.div>

      {/* Main Headline */}
      <h1 className="font-serif text-[48px] md:text-[64px] lg:text-[80px] leading-[1.05] font-bold text-warm-cream mb-8 tracking-tight">
        <motion.span 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="block"
        >
          Crafting
        </motion.span>
        <motion.span 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="block hero-headline-gradient"
        >
          Unforgettable
        </motion.span>
        <motion.span 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="block relative inline-block"
        >
          Flavors
          <svg className="absolute -bottom-2 left-0 w-full h-4 overflow-visible" viewBox="0 0 200 20" preserveAspectRatio="none">
            <path className="hero-underline" d="M 0,10 Q 50,20 100,10 T 200,10" />
          </svg>
        </motion.span>
      </h1>

      {/* Sub-Headline */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="font-sans text-[16px] md:text-[18px] text-[#A0A0A0] max-w-[480px] mb-10 leading-[1.6]"
      >
        Elevate your events with our authentic, multi-cuisine catering. From intimate gatherings to grand celebrations, we deliver culinary excellence.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="flex flex-col sm:flex-row gap-5 mb-16"
      >
        <Link 
          to="/menu"
          className="group relative overflow-hidden bg-gold-gradient text-rich-black font-sans text-[15px] font-bold tracking-wide px-8 py-4 rounded-full shadow-button-glow hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <span className="relative z-10">EXPLORE OUR MENU</span>
          <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
          {/* Ripple effect container */}
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </Link>
        
        <Link 
          to="/get-quote"
          className="group relative overflow-hidden bg-transparent border border-primary-gold/50 text-primary-gold font-sans text-[15px] font-bold tracking-wide px-8 py-4 rounded-full backdrop-blur-sm hover:bg-primary-gold/10 hover:border-primary-gold active:scale-95 transition-all duration-300 flex items-center justify-center"
        >
          <span className="relative z-10">GET FREE QUOTE</span>
        </Link>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="flex items-center gap-6 border-t border-white/10 pt-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-rich-black bg-charcoal overflow-hidden">
                <img 
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  alt="Customer" 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-primary-gold text-primary-gold" />
              <span className="font-sans text-[14px] font-bold text-warm-cream">4.9/5</span>
            </div>
            <span className="font-sans text-[12px] text-[#808080]">200+ Reviews</span>
          </div>
        </div>
        
        <div className="w-[1px] h-10 bg-white/10" />
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-gold/10 flex items-center justify-center">
            <Award size={20} className="text-primary-gold" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-[14px] font-bold text-warm-cream">Award Winning</span>
            <span className="font-sans text-[12px] text-[#808080]">Catering Service</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
