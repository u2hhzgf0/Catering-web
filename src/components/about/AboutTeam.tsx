import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Harin Patel',
    title: 'Founder & Executive Chef',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=800&auto=format&fit=crop',
    quote: '"Cooking is my language of love, spoken through spices."',
    experience: '20+ Years Experience',
    socials: { instagram: '#', twitter: '#', linkedin: '#' }
  },
  {
    name: 'Aisha Rahman',
    title: 'Head of Culinary Operations',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    quote: '"Precision in the kitchen translates to perfection on the plate."',
    experience: '15+ Years Experience',
    socials: { instagram: '#', linkedin: '#' }
  },
  {
    name: 'David Chen',
    title: 'Master Spice Blender',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
    quote: '"Every spice has a story; my job is to tell it beautifully."',
    experience: '12+ Years Experience',
    socials: { instagram: '#', twitter: '#' }
  },
  {
    name: 'Elena Rossi',
    title: 'Events & Catering Director',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
    quote: '"We don\'t just cater events; we curate unforgettable experiences."',
    experience: '10+ Years Experience',
    socials: { linkedin: '#' }
  }
];

export function AboutTeam() {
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
            ✦ THE TEAM ✦
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-[32px] md:text-[48px] leading-[1.2] mb-6"
          >
            Meet the Hands That Create the Magic
          </motion.h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-[#1A1A2E] border border-[#FFF8F0]/10"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover Overlay (Slide-up) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#D4A853]/90 via-[#D4A853]/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out flex flex-col justify-end p-6 text-center">
                  <p className="font-serif italic text-[#0F0F0F] text-lg mb-4 leading-snug">
                    {member.quote}
                  </p>
                  <p className="font-sans text-sm font-bold text-[#0F0F0F] uppercase tracking-wider mb-6">
                    {member.experience}
                  </p>
                  
                  {/* Social Links */}
                  <div className="flex justify-center gap-4">
                    {member.socials.instagram && (
                      <a href={member.socials.instagram} className="text-[#0F0F0F] hover:text-white transition-colors">
                        <Instagram className="w-5 h-5" />
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a href={member.socials.twitter} className="text-[#0F0F0F] hover:text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                      </a>
                    )}
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} className="text-[#0F0F0F] hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Info Container */}
              <div className="p-6 text-center bg-[#1A1A2E] relative z-10 group-hover:bg-[#0F0F0F] transition-colors duration-500">
                <h3 className="font-serif text-xl md:text-2xl text-[#FFF8F0] mb-2">
                  {member.name}
                </h3>
                <p className="font-sans text-[#D4A853] text-sm uppercase tracking-wider">
                  {member.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
