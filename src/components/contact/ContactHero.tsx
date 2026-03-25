import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

export function ContactHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-rich-black pt-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1934&auto=format&fit=crop"
          alt="Restaurant Interior"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rich-black/80 via-rich-black/60 to-rich-black" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-primary-gold font-sans tracking-[0.2em] text-sm uppercase mb-4 block">
            Get in Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-off-white mb-6">
            Let's Start a <span className="text-gradient-gold italic">Conversation</span>
          </h1>
          <p className="text-off-white/80 text-lg md:text-xl font-sans max-w-2xl mx-auto mb-10">
            Whether you're planning an event, have a question about our menu, or just want to say hello, we'd love to hear from you.
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-3 text-off-white/90"
            >
              <div className="w-10 h-10 rounded-full bg-primary-gold/10 flex items-center justify-center border border-primary-gold/20">
                <Phone className="w-5 h-5 text-primary-gold" />
              </div>
              <span className="font-sans">020 8123 4567</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center gap-3 text-off-white/90"
            >
              <div className="w-10 h-10 rounded-full bg-primary-gold/10 flex items-center justify-center border border-primary-gold/20">
                <Mail className="w-5 h-5 text-primary-gold" />
              </div>
              <span className="font-sans">hello@harincurry.co.uk</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center gap-3 text-off-white/90"
            >
              <div className="w-10 h-10 rounded-full bg-primary-gold/10 flex items-center justify-center border border-primary-gold/20">
                <MapPin className="w-5 h-5 text-primary-gold" />
              </div>
              <span className="font-sans">London, UK</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
