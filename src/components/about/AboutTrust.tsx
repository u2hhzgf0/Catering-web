import { motion } from 'motion/react';
import { ShieldCheck, Award, CheckCircle, Leaf } from 'lucide-react';

const certifications = [
  {
    icon: ShieldCheck,
    title: '5-STAR HYGIENE',
    description: 'Consistently awarded the highest food hygiene rating by local authorities.'
  },
  {
    icon: Award,
    title: 'ISO CERTIFIED',
    description: 'Adhering to international standards for quality management systems.'
  },
  {
    icon: CheckCircle,
    title: '100% HALAL',
    description: 'All our meats are sourced from certified Halal suppliers.'
  },
  {
    icon: Leaf,
    title: 'VEGAN OPTIONS',
    description: 'Dedicated preparation areas to ensure zero cross-contamination.'
  }
];

export function AboutTrust() {
  return (
    <section className="py-24 md:py-32 bg-[#0F0F0F] text-[#FFF8F0] relative overflow-hidden">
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
            ✦ TRUST & SAFETY ✦
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-[32px] md:text-[48px] leading-[1.2] mb-6"
          >
            Your Safety is Our Priority
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-[16px] md:text-[18px] text-[#FFF8F0]/60 leading-relaxed"
          >
            We adhere to the strictest standards of food safety and quality control, ensuring peace of mind with every bite.
          </motion.p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative"
              >
                {/* Floating Animation Wrapper */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                  className="flex flex-col items-center p-8 rounded-2xl bg-[#1A1A2E]/50 border border-[#D4A853]/20 hover:border-[#D4A853] hover:bg-[#1A1A2E] transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,168,83,0.15)] hover:scale-105"
                >
                  {/* Icon Container */}
                  <div className="w-20 h-20 rounded-xl bg-[#0F0F0F] border border-[#D4A853]/30 flex items-center justify-center mb-6 group-hover:border-[#D4A853] transition-colors duration-500 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#D4A853]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <Icon className="w-10 h-10 text-[#D4A853] relative z-10" strokeWidth={1.5} />
                  </div>

                  {/* Text Content */}
                  <h3 className="font-sans text-lg font-bold text-[#FFF8F0] tracking-wider uppercase mb-4 text-center group-hover:text-[#D4A853] transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="font-sans text-sm text-[#FFF8F0]/60 text-center leading-relaxed">
                    {cert.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
