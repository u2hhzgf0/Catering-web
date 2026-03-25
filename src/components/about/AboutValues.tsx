import { motion } from 'motion/react';
import { Leaf, Flame, HeartHandshake, Utensils, Star, ShieldCheck } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'FRESH INGREDIENTS',
    description: 'We source only the finest, locally-grown produce and authentic spices to ensure every dish bursts with natural flavor.',
  },
  {
    icon: Flame,
    title: 'PASSIONATE CRAFT',
    description: 'Cooking is an art form. Our chefs pour their hearts into every recipe, honoring traditional methods while embracing innovation.',
  },
  {
    icon: HeartHandshake,
    title: 'GENUINE HOSPITALITY',
    description: 'We treat every guest like family. Warmth, respect, and impeccable service are the cornerstones of our dining experience.',
  },
  {
    icon: Utensils,
    title: 'CULINARY HERITAGE',
    description: 'Our recipes are heirlooms, passed down through generations, preserving the authentic taste of our cultural roots.',
  },
  {
    icon: Star,
    title: 'UNCOMPROMISING QUALITY',
    description: 'From the first chop to the final garnish, we maintain the highest standards of excellence in every aspect of our kitchen.',
  },
  {
    icon: ShieldCheck,
    title: 'TRUST & INTEGRITY',
    description: 'We believe in transparency, ethical sourcing, and building lasting relationships with our community and partners.',
  },
];

export function AboutValues() {
  return (
    <section className="py-24 md:py-32 bg-[#FFF8F0] text-[#0F0F0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[#D4A853] text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-medium"
          >
            ✦ OUR VALUES ✦
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-[32px] md:text-[48px] leading-[1.2] mb-6 text-[#0F0F0F]"
          >
            The Pillars Behind Every Perfect Plate
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-[16px] md:text-[18px] text-gray-600 leading-relaxed"
          >
            These core principles guide our hands, inspire our recipes, and ensure that every meal we serve is a masterpiece of flavor and care.
          </motion.p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* 3D-like Icon Container */}
                <div className="relative w-20 h-20 mx-auto mb-6 rounded-full bg-[#FFF8F0] flex items-center justify-center border border-[#D4A853]/20 group-hover:border-[#D4A853] transition-colors duration-500">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#D4A853]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Icon 
                    className="w-10 h-10 text-[#D4A853] relative z-10 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500" 
                    strokeWidth={1.5}
                  />
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(212,168,83,0.4)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <h3 className="font-serif text-xl md:text-2xl text-[#0F0F0F] mb-4 group-hover:text-[#D4A853] transition-colors duration-300">
                  {value.title}
                </h3>
                
                <p className="font-sans text-gray-600 leading-relaxed">
                  {value.description}
                </p>

                {/* Decorative bottom line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-transparent via-[#D4A853] to-transparent group-hover:w-1/2 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
