import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function AboutBeginning() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const image1Y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const image2Y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#FFF8F0] text-[#0F0F0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-16 items-center">
          
          {/* Left Side: Images */}
          <div className="relative h-[600px] w-full flex items-center justify-center">
            {/* Main Image */}
            <motion.div 
              style={{ y: image1Y }}
              className="relative w-[80%] h-[80%] rounded-[12px] overflow-hidden shadow-2xl z-10"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1000&auto=format&fit=crop" 
                alt="Founder in the kitchen"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Decorative Golden Corner Brackets */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none p-4" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path 
                  d="M10,30 L10,10 L30,10" 
                  fill="none" stroke="#D4A853" strokeWidth="0.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
                <motion.path 
                  d="M90,30 L90,10 L70,10" 
                  fill="none" stroke="#D4A853" strokeWidth="0.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
                <motion.path 
                  d="M10,70 L10,90 L30,90" 
                  fill="none" stroke="#D4A853" strokeWidth="0.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
                <motion.path 
                  d="M90,70 L90,90 L70,90" 
                  fill="none" stroke="#D4A853" strokeWidth="0.5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </svg>
            </motion.div>

            {/* Smaller Overlapping Image */}
            <motion.div 
              style={{ y: image2Y }}
              className="absolute bottom-0 right-0 w-[50%] h-[40%] rounded-[12px] overflow-hidden shadow-xl z-20 border-4 border-[#FFF8F0]"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              <img 
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop" 
                alt="Spices on a table"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Right Side: Story Content */}
          <motion.div 
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="text-[#D4A853] text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-medium">
              ✦ THE BEGINNING ✦
            </div>
            
            <h2 className="font-serif text-[32px] md:text-[42px] leading-[1.2] text-[#0F0F0F] mb-6">
              A Kitchen Dream That Became a Legacy
            </h2>
            
            <div className="w-16 h-[1px] bg-[#D4A853] mb-8" />
            
            <div className="space-y-6 font-sans text-[16px] text-gray-700 leading-relaxed">
              <p>
                It started with a simple belief: that food is more than sustenance; it is a language of love, a bridge between generations, and the centerpiece of every great celebration. Over fifteen years ago, our founder began blending spices in a small kitchen, guided by recipes passed down through generations.
              </p>
              <p>
                What began as intimate family gatherings soon blossomed into a passion for sharing these authentic flavors with the world. Every pinch of turmeric, every roasted cumin seed, and every slow-cooked curry was a testament to our dedication to culinary excellence.
              </p>
            </div>

            {/* Pull Quote */}
            <motion.div 
              className="mt-10 p-6 bg-[#FDF5E6] border-l-4 border-[#D4A853] rounded-r-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="font-serif italic text-lg md:text-xl text-[#0F0F0F] leading-snug mb-4">
                "Every recipe carries the warmth of our family table. We don't just cook food; we craft memories."
              </p>
              <p className="font-sans text-sm font-semibold text-[#D4A853] uppercase tracking-wider">
                — Harin, Founder
              </p>
            </motion.div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
