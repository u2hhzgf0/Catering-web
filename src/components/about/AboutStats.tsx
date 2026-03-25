import { motion, useInView, useAnimation } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { label: 'YEARS OF EXPERIENCE', value: 15, suffix: '+' },
  { label: 'EVENTS CATERED', value: 2500, suffix: '+' },
  { label: 'HAPPY GUESTS', value: 150, suffix: 'k+' },
  { label: 'FRESH INGREDIENTS', value: 100, suffix: '%' }
];

export function AboutStats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section className="relative py-32 bg-[#0F0F0F] text-[#FFF8F0] overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1920&auto=format&fit=crop")',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F] via-black/60 to-[#0F0F0F] z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#D4A853]/20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial="hidden"
              animate={controls}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: index * 0.2 } }
              }}
              className="flex flex-col items-center justify-center py-8 lg:py-0 px-4 text-center"
            >
              <div className="font-serif text-[48px] md:text-[64px] lg:text-[80px] leading-none text-[#D4A853] mb-4 flex items-baseline">
                <Counter value={stat.value} duration={2} isInView={isInView} />
                <span className="text-[32px] md:text-[48px] ml-1">{stat.suffix}</span>
              </div>
              <p className="font-sans text-sm md:text-base uppercase tracking-[0.2em] text-[#FFF8F0]/70 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Simple Counter Component
function Counter({ value, duration, isInView }: { value: number; duration: number; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const totalFrames = Math.round(duration * 60); // Assuming 60fps
    const increment = end / totalFrames;

    let currentFrame = 0;
    const timer = setInterval(() => {
      start += increment;
      currentFrame++;
      if (currentFrame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return <span>{count}</span>;
}
