import { motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect } from 'react';

export function HeroImage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Parallax tilt effect
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position relative to center of screen
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      x.set((e.clientX - centerX) / 10);
      y.set((e.clientY - centerY) / 10);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <div className="relative z-10 w-full lg:w-1/2 h-full flex items-center justify-center mt-12 lg:mt-0">
      {/* Container for 3D tilt */}
      <motion.div 
        style={{ rotateX, rotateY, perspective: 1000 }}
        className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] lg:w-[550px] lg:h-[550px]"
      >
        {/* Golden Halo/Ring */}
        <div className="absolute inset-[-10%] rounded-full border-[1px] border-primary-gold/30 border-dashed animate-[rotate-halo_30s_linear_infinite]" />
        <div className="absolute inset-[-5%] rounded-full border-[2px] border-primary-gold/10 animate-[rotate-halo_40s_linear_infinite_reverse]" />
        
        {/* Soft Golden Glow Behind */}
        <div className="absolute inset-[10%] rounded-full bg-primary-gold/20 blur-[60px] mix-blend-screen" />

        {/* Hero Food Image */}
        <motion.div 
          className="relative w-full h-full rounded-full overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] border-4 border-primary-gold/20 animate-[hero-float_6s_ease-in-out_infinite]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img 
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=1000&auto=format&fit=crop" 
            alt="Premium Butter Chicken" 
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
          {/* Inner shadow for depth */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.6)] pointer-events-none" />
        </motion.div>

        {/* Scattered Herbs/Spices (Floating around the image) */}
        <motion.div 
          className="absolute top-[10%] right-[10%] w-12 h-12 bg-[url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=100&auto=format&fit=crop')] bg-cover rounded-full shadow-lg border border-white/10"
          animate={{ y: [0, -15, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[15%] left-[5%] w-16 h-16 bg-[url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=100&auto=format&fit=crop')] bg-cover rounded-full shadow-lg border border-white/10"
          animate={{ y: [0, 20, 0], rotate: [0, -30, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Golden Light Rays */}
        <div className="absolute top-0 right-0 w-[200%] h-[200%] -translate-y-1/2 translate-x-1/4 bg-[radial-gradient(ellipse_at_center,rgba(212,168,83,0.15)_0%,transparent_60%)] blur-[40px] pointer-events-none mix-blend-screen" />
      </motion.div>
    </div>
  );
}
