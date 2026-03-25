import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

// SVG paths for spices to act as 3D-like elements
const StarAnise = () => (
  <svg viewBox="0 0 100 100" fill="#8B4513" className="w-full h-full drop-shadow-2xl">
    <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" />
    <circle cx="50" cy="50" r="10" fill="#5C2E0B" />
  </svg>
);

const Cinnamon = () => (
  <svg viewBox="0 0 100 100" fill="#A0522D" className="w-full h-full drop-shadow-2xl">
    <rect x="30" y="10" width="40" height="80" rx="10" />
    <path d="M35 10 V90 M45 10 V90 M55 10 V90 M65 10 V90" stroke="#6B3E1B" strokeWidth="2" />
  </svg>
);

const Cardamom = () => (
  <svg viewBox="0 0 100 100" fill="#556B2F" className="w-full h-full drop-shadow-2xl">
    <ellipse cx="50" cy="50" rx="20" ry="40" />
    <path d="M50 10 Q60 50 50 90" stroke="#3A4B1F" strokeWidth="2" fill="none" />
  </svg>
);

export function HeroBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep cinematic gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, #1a120b 0%, #0a0a0a 60%, #000000 100%)'
        }}
      />

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Ambient warm orange glow */}
      <motion.div 
        className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#ff4e00] rounded-full blur-[120px] opacity-10 mix-blend-screen"
        animate={{
          x: mousePos.x * -2,
          y: mousePos.y * -2,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        style={{ transform: 'translate(-50%, -50%)' }}
      />

      {/* Smoke/Steam Wisps */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[60vh] opacity-30 mix-blend-screen pointer-events-none">
        <div className="w-full h-full bg-gradient-to-t from-white/10 to-transparent blur-3xl animate-[steam-rise_8s_ease-in-out_infinite]" />
        <div className="w-full h-full bg-gradient-to-t from-white/10 to-transparent blur-3xl animate-[steam-rise_12s_ease-in-out_infinite_4s] absolute inset-0" />
      </div>

      {/* 3D Spice Models (Simulated with SVGs and Framer Motion) */}
      <motion.div 
        className="absolute top-[20%] right-[15%] w-16 h-16 opacity-60 blur-[2px]"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 45, 90, 180, 360],
          x: mousePos.x * 3,
        }}
        transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 20, repeat: Infinity, ease: "linear" } }}
      >
        <StarAnise />
      </motion.div>

      <motion.div 
        className="absolute bottom-[30%] left-[10%] w-20 h-20 opacity-40 blur-[4px]"
        animate={{
          y: [0, 30, 0],
          rotate: [0, -45, -90, -180, -360],
          x: mousePos.x * -4,
        }}
        transition={{ y: { duration: 8, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 25, repeat: Infinity, ease: "linear" } }}
      >
        <Cinnamon />
      </motion.div>

      <motion.div 
        className="absolute top-[40%] left-[40%] w-12 h-12 opacity-50 blur-[1px]"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 30, 0, -30, 0],
          x: mousePos.x * 2,
        }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 10, repeat: Infinity, ease: "easeInOut" } }}
      >
        <Cardamom />
      </motion.div>

      {/* Floating Particles (Turmeric, Chili, Pepper) */}
      {Array.from({ length: 40 }).map((_, i) => {
        const isTurmeric = i % 3 === 0;
        const isChili = i % 3 === 1;
        
        const color = isTurmeric ? '#F4D03F' : isChili ? '#E74C3C' : '#1C1C1C';
        const size = Math.random() * 4 + 2;
        const blur = Math.random() * 3;
        const opacity = Math.random() * 0.5 + 0.2;
        
        return (
          <div
            key={i}
            className="absolute rounded-full animate-[particle-float_15s_ease-in-out_infinite]"
            style={{
              backgroundColor: color,
              width: `${size}px`,
              height: `${size}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: `blur(${blur}px)`,
              opacity: opacity,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 20 + 10}s`,
              // @ts-ignore - Custom CSS variables for keyframes
              '--x1': `${Math.random() * 100 - 50}px`,
              '--y1': `${Math.random() * 100 - 50}px`,
              '--x2': `${Math.random() * 100 - 50}px`,
              '--y2': `${Math.random() * 100 - 50}px`,
              '--x3': `${Math.random() * 100 - 50}px`,
              '--y3': `${Math.random() * 100 - 50}px`,
              '--opacity': opacity,
            }}
          />
        );
      })}
    </div>
  );
}
