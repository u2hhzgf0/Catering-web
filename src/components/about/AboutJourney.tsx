import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const milestones = [
  {
    year: '2008',
    title: 'The First Recipe',
    description: 'Our founder started blending spices in a small kitchen, creating the signature curry base that would define our brand.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2012',
    title: 'Opening Doors',
    description: 'We opened our first small eatery, serving authentic, home-cooked meals to the local community.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2016',
    title: 'Catering Excellence',
    description: 'Expanded into premium catering, bringing our culinary magic to weddings and grand celebrations.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop',
  },
  {
    year: '2023',
    title: 'A New Era',
    description: 'Rebranded as Harin Curry House, solidifying our legacy as a premier culinary destination.',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop',
  },
];

export function AboutJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#0F0F0F] text-[#FFF8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[#D4A853] text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-medium"
          >
            ✦ OUR JOURNEY ✦
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-[32px] md:text-[48px] leading-[1.2] mb-6"
          >
            15 Years of Crafting Culinary Excellence
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#FFF8F0]/10 -translate-x-1/2">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#D4A853] to-transparent"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Milestones */}
          <div className="space-y-24">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center justify-between w-full">
                  
                  {/* Milestone Dot */}
                  <motion.div 
                    className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full border-2 border-[#D4A853] bg-[#0F0F0F] -translate-x-1/2 z-10"
                    initial={{ scale: 0.5, backgroundColor: "#0F0F0F" }}
                    whileInView={{ scale: 1.2, backgroundColor: "#D4A853", boxShadow: "0 0 15px rgba(212,168,83,0.6)" }}
                    viewport={{ once: true, margin: "-200px" }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Content Card */}
                  <motion.div 
                    className={`w-full md:w-[45%] pl-20 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <div className="group relative p-6 md:p-8 rounded-2xl bg-[#FFF8F0]/5 border border-[#FFF8F0]/10 backdrop-blur-sm hover:bg-[#FFF8F0]/10 transition-colors duration-500 overflow-hidden">
                      
                      {/* Year Badge */}
                      <div className={`inline-block px-4 py-1 rounded-full bg-[#D4A853]/20 text-[#D4A853] font-sans text-sm font-bold tracking-wider mb-4 ${isEven ? 'md:ml-auto' : ''}`}>
                        {milestone.year}
                      </div>
                      
                      <h3 className="font-serif text-2xl md:text-3xl text-[#FFF8F0] mb-4">
                        {milestone.title}
                      </h3>
                      
                      <p className="font-sans text-[#FFF8F0]/70 leading-relaxed mb-6">
                        {milestone.description}
                      </p>

                      {/* Image */}
                      <div className="relative h-48 rounded-xl overflow-hidden">
                        <img 
                          src={milestone.image} 
                          alt={milestone.title}
                          className="w-full h-full object-cover filter sepia-[0.5] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/80 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
