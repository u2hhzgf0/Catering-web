import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Users, Utensils, Calendar, Star } from 'lucide-react';
import { OCCASIONS_DATA } from './Occasions';

export function OccasionDetail() {
  const { slug } = useParams();
  const occasion = OCCASIONS_DATA.find(o => o.slug === slug);

  if (!occasion) {
    return <Navigate to="/occasions" replace />;
  }

  return (
    <div className="bg-rich-black min-h-screen pb-24 md:pb-0">
      {/* SECTION 1: HERO (SPLIT LAYOUT) */}
      <section className="relative pt-[120px] md:pt-[160px] pb-16 md:pb-[100px] px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          {/* Left: Text Content */}
          <div className="w-full lg:w-1/2 relative z-10">
            <div className="font-sans text-[13px] mb-6">
              <Link to="/" className="text-[#7A7A7A] hover:text-warm-cream transition-colors">Home</Link>
              <span className="text-[#7A7A7A] mx-2">/</span>
              <Link to="/occasions" className="text-[#7A7A7A] hover:text-warm-cream transition-colors">Occasions</Link>
              <span className="text-[#7A7A7A] mx-2">/</span>
              <span className="text-primary-gold">{occasion.title}</span>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-[48px] md:text-[64px] font-bold text-warm-cream mb-6 leading-[1.1]"
            >
              {occasion.title}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-sans text-[16px] md:text-[18px] text-[#B0B0B0] leading-relaxed mb-8"
            >
              {occasion.fullDesc}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center gap-6 mb-10 bg-white/5 border border-primary-gold/10 p-6 rounded-2xl"
            >
              <div>
                <span className="block font-sans text-[13px] text-[#7A7A7A] uppercase tracking-wider mb-1">Starting From</span>
                <span className="font-serif text-[32px] font-bold text-primary-gold">£{occasion.startingPrice}</span>
                <span className="font-sans text-[14px] text-[#7A7A7A]">/person</span>
              </div>
              <div className="w-[1px] h-12 bg-white/10 hidden sm:block" />
              <div>
                <span className="block font-sans text-[13px] text-[#7A7A7A] uppercase tracking-wider mb-1">Min. Guests</span>
                <div className="flex items-center gap-2">
                  <Users size={20} className="text-primary-gold" />
                  <span className="font-serif text-[24px] font-bold text-warm-cream">{occasion.minGuests}</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Link 
                to={`/get-quote?occasion=${occasion.id}`}
                className="inline-flex items-center justify-center h-[56px] px-8 bg-gold-gradient text-secondary-navy font-sans text-[16px] font-bold rounded-xl shadow-gold-glow hover:scale-[1.02] transition-transform w-full sm:w-auto"
              >
                Request a Quote
              </Link>
            </motion.div>
          </div>
          
          {/* Right: Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden border border-primary-gold/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img 
                src={occasion.image} 
                alt={occasion.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rich-black/60 to-transparent" />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary-gold/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-spice-red/20 rounded-full blur-3xl -z-10" />
          </motion.div>
          
        </div>
      </section>

      {/* SECTION 2: WHAT'S INCLUDED & SAMPLE MENU */}
      <section className="py-16 md:py-[100px] bg-charcoal border-t border-primary-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* What's Included */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <Star className="text-primary-gold" size={24} />
                <h2 className="font-serif text-[32px] md:text-[40px] font-bold text-warm-cream">
                  What's Included
                </h2>
              </div>
              <p className="font-sans text-[16px] text-[#B0B0B0] mb-8 leading-relaxed">
                Our {occasion.title.toLowerCase()} packages are designed to provide a seamless experience. We take care of the details so you can focus on your guests.
              </p>
              
              <ul className="space-y-4">
                {occasion.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-white/5 border border-white/10 p-4 rounded-xl">
                    <CheckCircle2 className="text-primary-gold shrink-0 mt-0.5" size={20} />
                    <span className="font-sans text-[16px] text-warm-cream">{feature}</span>
                  </li>
                ))}
                <li className="flex items-start gap-3 bg-white/5 border border-white/10 p-4 rounded-xl">
                  <CheckCircle2 className="text-primary-gold shrink-0 mt-0.5" size={20} />
                  <span className="font-sans text-[16px] text-warm-cream">Dedicated Event Manager</span>
                </li>
                <li className="flex items-start gap-3 bg-white/5 border border-white/10 p-4 rounded-xl">
                  <CheckCircle2 className="text-primary-gold shrink-0 mt-0.5" size={20} />
                  <span className="font-sans text-[16px] text-warm-cream">Setup and Cleanup</span>
                </li>
              </ul>
            </motion.div>
            
            {/* Sample Menu */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <Utensils className="text-primary-gold" size={24} />
                <h2 className="font-serif text-[32px] md:text-[40px] font-bold text-warm-cream">
                  Sample Menu
                </h2>
              </div>
              <p className="font-sans text-[16px] text-[#B0B0B0] mb-8 leading-relaxed">
                A glimpse into the culinary delights we offer. All menus can be fully customized to suit your preferences and dietary needs.
              </p>
              
              <div className="space-y-6 mb-10">
                {occasion.popularDishes.map((dish, idx) => (
                  <div key={idx} className="border-b border-primary-gold/10 pb-4 last:border-0">
                    <h4 className="font-serif text-[20px] font-bold text-primary-gold mb-2">{dish}</h4>
                    <p className="font-sans text-[14px] text-[#9A9A9A]">
                      Prepared with authentic spices and fresh ingredients. A crowd favorite for {occasion.title.toLowerCase()}.
                    </p>
                  </div>
                ))}
                <div className="border-b border-primary-gold/10 pb-4">
                   <h4 className="font-serif text-[20px] font-bold text-primary-gold mb-2">Assorted Desserts</h4>
                   <p className="font-sans text-[14px] text-[#9A9A9A]">
                     A selection of traditional and modern sweets to complete your meal.
                   </p>
                </div>
              </div>
              
              <Link 
                to="/menu"
                className="inline-flex items-center gap-2 text-primary-gold font-sans text-[16px] font-semibold hover:underline group"
              >
                View Full Menu
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
            
          </div>
        </div>
      </section>
      
      {/* SECTION 3: CTA */}
      <section className="py-16 md:py-[100px] relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-gold/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <Calendar className="mx-auto text-primary-gold mb-6" size={48} />
          <h2 className="font-serif text-[32px] md:text-[48px] font-bold text-warm-cream mb-6">
            Ready to plan your {occasion.title.toLowerCase()}?
          </h2>
          <p className="font-sans text-[16px] md:text-[18px] text-[#B0B0B0] mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your requirements, check availability, and receive a personalized quote.
          </p>
          <Link 
            to={`/get-quote?occasion=${occasion.id}`}
            className="inline-flex items-center justify-center h-[56px] px-8 bg-gold-gradient text-secondary-navy font-sans text-[16px] font-bold rounded-xl shadow-gold-glow hover:scale-[1.02] transition-transform"
          >
            Start Planning
          </Link>
        </div>
      </section>
    </div>
  );
}
