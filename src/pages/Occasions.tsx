import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Clock, Star } from 'lucide-react';

export const OCCASIONS_DATA = [
  {
    id: 'wedding',
    slug: 'wedding-catering',
    title: 'Wedding Receptions',
    shortDesc: 'Elegant dining experiences for your special day.',
    fullDesc: 'Make your wedding day truly unforgettable with our bespoke catering service. We offer a range of menus from traditional banquets to modern fusion cuisine, all crafted with the finest ingredients and impeccable presentation.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
    startingPrice: 45,
    minGuests: 50,
    features: ['Custom Menu Tasting', 'Full Staffing Provided', 'Tableware Included'],
    popularDishes: ['Lamb Biryani', 'Butter Chicken', 'Paneer Tikka Masala']
  },
  {
    id: 'corporate',
    slug: 'corporate-events',
    title: 'Corporate Events',
    shortDesc: 'Professional catering for meetings and galas.',
    fullDesc: 'Impress your clients and colleagues with our premium corporate catering. Whether it\'s a working lunch, a networking event, or a grand gala dinner, we deliver exceptional food and service that reflects your company\'s standards.',
    image: 'https://images.unsplash.com/photo-1505369717139-42024d6d03f0?q=80&w=1200&auto=format&fit=crop',
    startingPrice: 25,
    minGuests: 20,
    features: ['Flexible Delivery Times', 'Dietary Requirements Handled', 'Professional Setup'],
    popularDishes: ['Assorted Wraps', 'Mini Samosas', 'Fresh Fruit Platters']
  },
  {
    id: 'birthday',
    slug: 'birthday-parties',
    title: 'Birthday Parties',
    shortDesc: 'Fun and flavorful menus for all ages.',
    fullDesc: 'Celebrate another year with a feast everyone will love. From casual buffets to themed dining, our birthday catering packages are designed to take the stress out of hosting so you can enjoy the party.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8892b07439?q=80&w=1200&auto=format&fit=crop',
    startingPrice: 20,
    minGuests: 15,
    features: ['Kid-Friendly Options', 'Custom Cakes Available', 'Interactive Food Stations'],
    popularDishes: ['Chicken Tikka', 'Vegetable Spring Rolls', 'Gulab Jamun']
  },
  {
    id: 'festival',
    slug: 'festive-gatherings',
    title: 'Festive Gatherings',
    shortDesc: 'Traditional feasts for Diwali, Eid, and more.',
    fullDesc: 'Honor tradition with our authentic festive menus. We bring the rich flavors and aromas of home-cooked celebrations to your gathering, ensuring a memorable experience for family and friends.',
    image: 'https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=1200&auto=format&fit=crop',
    startingPrice: 30,
    minGuests: 25,
    features: ['Authentic Regional Dishes', 'Traditional Sweets', 'Generous Portions'],
    popularDishes: ['Mutton Rogan Josh', 'Dal Makhani', 'Rasmalai']
  }
];

export function Occasions() {
  return (
    <div className="bg-rich-black min-h-screen pb-24 md:pb-0">
      {/* SECTION 1: PAGE HERO */}
      <section className="relative h-[300px] md:h-[400px] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1920&auto=format&fit=crop" 
            alt="Occasions Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-rich-black/50 via-rich-black/80 to-rich-black" />
        </div>
        
        <div className="relative z-10 mt-[80px]">
          <div className="font-sans text-[13px] mb-4">
            <Link to="/" className="text-[#7A7A7A] hover:text-warm-cream transition-colors">Home</Link>
            <span className="text-[#7A7A7A] mx-2">/</span>
            <span className="text-primary-gold">Occasions</span>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-[40px] md:text-[56px] font-bold text-warm-cream mb-4 leading-tight"
          >
            Catering for Every <span className="text-gradient-gold">Celebration</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-sans text-[16px] md:text-[18px] text-[#B0B0B0] max-w-[600px] mx-auto"
          >
            From intimate gatherings to grand weddings, we make every moment memorable with exceptional food and service.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: OCCASION GRID */}
      <section className="py-16 md:py-[100px] relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {OCCASIONS_DATA.map((occasion, index) => (
              <motion.div
                key={occasion.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col bg-charcoal rounded-2xl overflow-hidden border border-primary-gold/10 hover:border-primary-gold/30 transition-colors duration-500"
              >
                {/* Image Container */}
                <div className="relative h-[240px] md:h-[300px] overflow-hidden">
                  <img 
                    src={occasion.image} 
                    alt={occasion.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-primary-gold/20 px-4 py-2 rounded-full">
                    <span className="font-sans text-[13px] text-warm-cream">From </span>
                    <span className="font-serif text-[18px] font-bold text-primary-gold">£{occasion.startingPrice}</span>
                    <span className="font-sans text-[13px] text-[#7A7A7A]">/pp</span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-warm-cream mb-3 group-hover:text-primary-gold transition-colors">
                    {occasion.title}
                  </h2>
                  <p className="font-sans text-[16px] text-[#B0B0B0] mb-6 leading-relaxed flex-1">
                    {occasion.shortDesc}
                  </p>

                  {/* Quick Stats */}
                  <div className="flex items-center gap-6 mb-8 border-y border-white/5 py-4">
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-primary-gold" />
                      <span className="font-sans text-[14px] text-[#9A9A9A]">Min. {occasion.minGuests} Guests</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star size={18} className="text-primary-gold" />
                      <span className="font-sans text-[14px] text-[#9A9A9A]">Premium Service</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Link 
                    to={`/occasions/${occasion.slug}`}
                    className="inline-flex items-center justify-between w-full bg-white/5 hover:bg-primary-gold/10 border border-primary-gold/20 hover:border-primary-gold text-warm-cream hover:text-primary-gold font-sans text-[15px] font-semibold px-6 py-4 rounded-xl transition-all duration-300 group/btn"
                  >
                    <span>View Details & Menus</span>
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: CTA */}
      <section className="py-16 md:py-[100px] border-t border-primary-gold/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-gold/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-serif text-[32px] md:text-[48px] font-bold text-warm-cream mb-6">
            Don't see your occasion?
          </h2>
          <p className="font-sans text-[16px] md:text-[18px] text-[#B0B0B0] mb-8">
            We offer fully bespoke catering services tailored to your specific needs, theme, and dietary requirements.
          </p>
          <Link 
            to="/get-quote"
            className="inline-flex items-center justify-center h-[56px] px-8 bg-gold-gradient text-secondary-navy font-sans text-[16px] font-bold rounded-xl shadow-gold-glow hover:scale-[1.02] transition-transform"
          >
            Request Custom Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
