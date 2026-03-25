import { motion } from 'framer-motion';
import { MapPin, Navigation, Car, Train } from 'lucide-react';

export function ContactMap() {
  return (
    <section className="relative h-[600px] w-full bg-rich-black overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540423056448!2d-0.12174238422956254!3d51.50330061882345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1645454321234!5m2!1sen!2suk"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) opacity(0.8)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Harin Curry House Location"
        />
        <div className="absolute inset-0 bg-rich-black/20 pointer-events-none" />
      </div>

      {/* Info Card Overlay */}
      <div className="container mx-auto px-4 h-full relative z-10 flex items-center justify-end">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-rich-black/95 backdrop-blur-md border border-primary-gold/20 p-8 max-w-md w-full shadow-card"
        >
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="w-6 h-6 text-primary-gold" />
            <h3 className="text-2xl font-serif text-off-white">Find Us</h3>
          </div>

          <div className="space-y-6">
            <div>
              <p className="font-sans text-off-white/80 leading-relaxed">
                123 Spice Lane<br />
                Covent Garden<br />
                London, WC2E 9DD<br />
                United Kingdom
              </p>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-gold/30 to-transparent" />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Train className="w-5 h-5 text-primary-dark-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans font-medium text-off-white text-sm uppercase tracking-wider mb-1">By Tube</h4>
                  <p className="font-sans text-sm text-off-white/70">
                    Covent Garden Station (Piccadilly Line) - 3 min walk<br />
                    Leicester Square Station - 5 min walk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Car className="w-5 h-5 text-primary-dark-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans font-medium text-off-white text-sm uppercase tracking-wider mb-1">Parking</h4>
                  <p className="font-sans text-sm text-off-white/70">
                    NCP Covent Garden (2 min walk)<br />
                    Street parking available after 6:30 PM
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-6 py-3 border border-primary-gold text-primary-gold font-sans uppercase tracking-widest text-sm hover:bg-primary-gold hover:text-rich-black transition-colors group"
            >
              <Navigation className="w-4 h-4 mr-2 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
