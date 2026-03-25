import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ContactCTA() {
  return (
    <section className="relative py-32 bg-rich-black overflow-hidden flex items-center justify-center text-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop"
          alt="Restaurant Ambiance"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-rich-black/80 to-rich-black/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-primary-gold font-sans tracking-[0.2em] text-sm uppercase mb-6 block">
            Ready to Experience Harin?
          </span>
          <h2 className="text-5xl md:text-7xl font-serif text-off-white mb-8">
            Book Your <span className="text-gradient-gold italic">Table</span>
          </h2>
          <p className="text-off-white/80 text-lg md:text-xl font-sans max-w-2xl mx-auto mb-12">
            Join us for an unforgettable culinary journey. Reserve your table online or call us directly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/get-quote"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-primary-gold text-rich-black font-sans uppercase tracking-widest text-sm font-semibold overflow-hidden transition-all hover:bg-primary-dark-gold w-full sm:w-auto"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book a Table
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <Link
              to="/menu"
              className="group relative inline-flex items-center justify-center px-8 py-4 border border-primary-gold text-primary-gold font-sans uppercase tracking-widest text-sm font-semibold overflow-hidden transition-all hover:bg-primary-gold/10 w-full sm:w-auto"
            >
              <span className="relative z-10">
                View Menu
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
