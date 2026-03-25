import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Utensils, ClipboardList, CheckCircle2, Star, Quote, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { Hero } from '../components/hero/Hero';

export function Home() {
  return (
    <div className="bg-rich-black overflow-hidden">
      <Hero />
      <StatsBar />
      <OccasionsSection />
      <HowItWorksSection />
      <FeaturedMenuSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <QuickQuoteSection />
      <GallerySection />
    </div>
  );
}



function StatsBar() {
  const stats = [
    { number: '500+', label: 'Events Catered' },
    { number: '50+', label: 'Menu Items' },
    { number: '4.9', label: 'Google Rating', icon: Star },
    { number: '100%', label: 'Fresh Ingred' },
    { number: '15+', label: 'Years Exp.' },
  ];

  return (
    <section className="bg-dark-surface py-12 border-y border-primary-gold/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col items-center text-center relative",
                i % 2 === 0 && i !== stats.length - 1 ? "after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-[1px] after:h-12 after:bg-white/5 md:after:hidden" : "",
                i !== stats.length - 1 ? "md:after:content-[''] md:after:absolute md:after:right-0 md:after:top-1/2 md:-translate-y-1/2 md:after:w-[1px] md:after:h-12 md:after:bg-white/5" : ""
              )}
            >
              {stat.icon && <stat.icon size={24} className="text-primary-gold mb-2" fill="currentColor" />}
              <div className="font-serif text-[32px] md:text-[42px] font-bold text-primary-gold leading-none mb-1">
                {stat.number}
              </div>
              <div className="font-sans text-sm font-medium text-[#7A7A7A] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OccasionsSection() {
  const occasions = [
    {
      title: 'Diwali Special',
      badge: '🪔 DIWALI SPECIAL',
      desc: 'Festival of Lights Feast — 20+ traditional dishes for your Diwali celebration',
      price: 'From £15/person',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop',
      slug: 'diwali'
    },
    {
      title: 'Christmas Feast',
      badge: '🎄 CHRISTMAS FEAST',
      desc: 'Holiday celebration with Indian-inspired Christmas specials',
      price: 'From £18/person',
      image: 'https://images.unsplash.com/photo-1576867757603-05b1afabc4b6?q=80&w=800&auto=format&fit=crop',
      slug: 'christmas'
    },
    {
      title: 'Eid Special',
      badge: '🌙 EID CELEBRATION',
      desc: 'Halal-certified Eid feast crafted with love and tradition',
      price: 'From £16/person',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop',
      slug: 'eid'
    },
    {
      title: 'Events & Parties',
      badge: '🎉 CUSTOM EVENTS',
      desc: 'Birthdays, weddings, corporate — fully customized catering',
      price: 'Custom pricing',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop',
      slug: 'custom'
    }
  ];

  return (
    <section className="bg-rich-black py-[120px]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-sans text-[13px] font-bold tracking-[4px] text-primary-gold uppercase mb-4 relative inline-block">
            SPECIAL OCCASIONS
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-primary-gold" />
          </p>
          <h2 className="font-serif text-[40px] md:text-[48px] font-bold text-warm-cream leading-tight mt-8 mb-4">
            Celebrate Every Moment<br />
            <span className="text-primary-gold">with Perfect Food</span>
          </h2>
          <p className="font-sans text-lg text-[#9A9A9A] max-w-[600px] mx-auto">
            From festive feasts to intimate gatherings, we craft menus that make every occasion special
          </p>
        </div>

        <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
          {occasions.map((occ, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="min-w-[280px] w-full md:min-w-0 snap-center group cursor-pointer"
            >
              <div className="relative bg-charcoal border border-primary-gold/10 rounded-[20px] overflow-hidden aspect-[4/5] flex flex-col transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-card-hover group-hover:border-primary-gold/30">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold-gradient opacity-0 group-hover:opacity-100 transition-opacity z-20" />
                
                <div className="relative h-[55%] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent z-10" />
                  <img
                    src={occ.image}
                    alt={occ.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                    <span className="font-sans text-[13px] font-semibold text-warm-cream">{occ.badge}</span>
                  </div>
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between relative z-20 bg-charcoal">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-warm-cream mb-2">{occ.title}</h3>
                    <p className="font-sans text-sm text-[#9A9A9A] line-clamp-2">{occ.desc}</p>
                  </div>
                  <div className="mt-4">
                    <p className="font-sans text-base text-primary-gold font-medium mb-3">{occ.price}</p>
                    <Link to={`/occasions/${occ.slug}`} className="inline-flex items-center gap-2 font-sans text-[15px] font-semibold text-primary-gold group/link">
                      Explore Menu <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { num: '01', title: 'Browse Menu', desc: 'Explore our curated menu with 50+ dishes across categories', icon: Utensils },
    { num: '02', title: 'Request Quote', desc: 'Fill a simple form with your event details. No payment needed', icon: ClipboardList },
    { num: '03', title: 'Accept & Pay', desc: 'Review your personalized quote and pay securely online', icon: CheckCircle2 },
    { num: '04', title: 'Enjoy Your Feast', desc: 'We prepare and deliver fresh food right to your event venue', icon: Star },
  ];

  return (
    <section className="bg-dark-surface py-[120px]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="font-sans text-[13px] font-bold tracking-[4px] text-primary-gold uppercase mb-4 relative inline-block">
            HOW IT WORKS
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-primary-gold" />
          </p>
          <h2 className="font-serif text-[40px] md:text-[48px] font-bold text-warm-cream leading-tight mt-8">
            Order Your Feast in<br />
            <span className="text-primary-gold">4 Simple Steps</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connection Line Desktop */}
          <div className="hidden md:block absolute top-[32px] left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-primary-gold/30" />
          
          {/* Connection Line Mobile */}
          <div className="md:hidden absolute top-[32px] bottom-[32px] left-[32px] w-[2px] border-l-2 border-dashed border-primary-gold/30" />

          <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="flex md:flex-col items-center md:text-center gap-6 md:gap-4 w-full md:w-1/4"
              >
                <div className="relative shrink-0">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-sans font-bold text-[14px] text-primary-gold hidden md:block">
                    {step.num}
                  </div>
                  <div className="w-[64px] h-[64px] rounded-full bg-primary-gold/10 border-2 border-primary-gold flex items-center justify-center">
                    <step.icon size={28} className="text-primary-gold" />
                  </div>
                </div>
                <div>
                  <h3 className="font-sans text-[20px] font-semibold text-warm-cream mb-2">{step.title}</h3>
                  <p className="font-sans text-[15px] text-[#9A9A9A] max-w-[240px] mx-auto">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedMenuSection() {
  const categories = ['★ Popular', 'Starters', 'Main Course', 'Biryani', 'Breads', 'Desserts'];
  const [activeTab, setActiveTab] = useState('★ Popular');

  const dishes = [
    { title: 'Paneer Tikka Masala', desc: 'Rich, creamy cottage cheese in aromatic tomato gravy', price: '£12.50', veg: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=600&auto=format&fit=crop' },
    { title: 'Chicken Biryani', desc: 'Fragrant basmati rice cooked with tender chicken and spices', price: '£14.00', veg: false, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop' },
    { title: 'Garlic Naan', desc: 'Soft, fluffy bread baked in tandoor with garlic butter', price: '£3.50', veg: true, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop' },
    { title: 'Gulab Jamun', desc: 'Sweet milk dumplings soaked in rose-scented syrup', price: '£4.50', veg: true, image: 'https://images.unsplash.com/photo-1593701461250-d7b2280e5a13?q=80&w=600&auto=format&fit=crop' },
  ];

  return (
    <section className="bg-rich-black py-[120px]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="font-sans text-[13px] font-bold tracking-[4px] text-primary-gold uppercase mb-4 relative inline-block">
            OUR MENU
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-primary-gold" />
          </p>
          <h2 className="font-serif text-[40px] md:text-[48px] font-bold text-warm-cream leading-tight mt-8">
            Signature Dishes<br />
            <span className="text-primary-gold">You'll Love</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 justify-start md:justify-center mb-12 border-b border-white/10 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={cn(
                "whitespace-nowrap px-6 py-3 font-sans text-[14px] transition-all relative",
                activeTab === cat ? "text-primary-gold font-semibold" : "text-[#7A7A7A] hover:text-warm-cream"
              )}
            >
              {cat}
              {activeTab === cat && (
                <motion.div layoutId="activeTab" className="absolute bottom-[-2px] left-0 right-0 h-[2px] bg-primary-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-8 snap-x snap-mandatory">
          {dishes.map((dish, i) => (
            <div key={i} className="min-w-[260px] md:min-w-[300px] snap-center group cursor-pointer">
              <div className="bg-charcoal border border-primary-gold/10 rounded-2xl overflow-hidden transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-card-hover group-hover:border-primary-gold/30">
                <div className="relative h-[200px] overflow-hidden">
                  <img src={dish.image} alt={dish.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md border border-black/10 flex items-center gap-1">
                    <span className="text-[10px] font-bold text-black">{dish.veg ? '🟢 V' : '🔴 N'}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-[20px] font-bold text-warm-cream mb-1">{dish.title}</h3>
                  <p className="font-sans text-[14px] text-[#9A9A9A] line-clamp-2 mb-4 h-10">{dish.desc}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-serif text-[22px] font-bold text-primary-gold">{dish.price}</span>
                      <span className="font-sans text-[14px] text-[#7A7A7A]">/person</span>
                    </div>
                    <button className="font-sans text-[14px] font-semibold text-primary-gold border border-primary-gold px-4 py-2 rounded-lg hover:bg-primary-gold/10 transition-colors">
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/menu" className="inline-flex items-center gap-2 font-sans text-base font-semibold text-primary-gold hover:underline group">
            View Full Menu <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const usps = [
    { title: '100% Fresh Ingredients', desc: 'We source daily from trusted local farms' },
    { title: 'Customizable Menus', desc: 'Tailor-made for your event' },
    { title: 'On-time Delivery Guaranteed', desc: 'Hot and ready when you need it' },
    { title: 'Halal, Veg & Vegan Options', desc: 'Catering to all dietary needs' },
    { title: '5-Star Hygiene Rating', desc: 'Impeccable kitchen standards' },
    { title: 'No Hidden Charges', desc: 'Transparent pricing always' },
  ];

  return (
    <section className="bg-dark-surface py-[120px]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Left: 3D Visual Fallback */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,83,0.15)_0%,transparent_70%)] rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop" 
              alt="Curry Bowl" 
              className="relative z-10 w-full max-w-[500px] mx-auto rounded-full shadow-2xl border-4 border-primary-gold/20 animate-[float_6s_ease-in-out_infinite]"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2">
            <p className="font-sans text-[13px] font-bold tracking-[4px] text-primary-gold uppercase mb-4 relative inline-block">
              WHY US
              <span className="absolute -bottom-4 left-0 w-10 h-[2px] bg-primary-gold" />
            </p>
            <h2 className="font-serif text-[32px] md:text-[40px] font-bold text-warm-cream leading-tight mt-8 mb-10">
              Why Families &<br />Businesses Trust Us
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {usps.map((usp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-4"
                >
                  <div className="w-[36px] h-[36px] rounded-full bg-primary-gold/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={20} className="text-primary-gold" />
                  </div>
                  <div>
                    <h3 className="font-sans text-[18px] font-semibold text-warm-cream mb-1">{usp.title}</h3>
                    <p className="font-sans text-[14px] text-[#9A9A9A]">{usp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const reviews = [
    { name: 'Priya Sharma', event: 'Diwali Event', loc: 'Leicester', text: 'The Diwali catering was absolutely phenomenal! Every single guest complimented the food. The biryani was the star of the evening!' },
    { name: 'David Miller', event: 'Corporate Lunch', loc: 'Birmingham', text: 'Professional service and incredible flavors. They handled our 200-person corporate event flawlessly. Highly recommended.' },
    { name: 'Aisha Khan', event: 'Wedding Reception', loc: 'London', text: 'Harin Curry House made our wedding day perfect. The customized menu was exactly what we wanted, and the presentation was beautiful.' },
  ];

  return (
    <section className="bg-rich-black py-[120px]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="font-sans text-[13px] font-bold tracking-[4px] text-primary-gold uppercase mb-4 relative inline-block">
          TESTIMONIALS
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-primary-gold" />
        </p>
        <h2 className="font-serif text-[40px] md:text-[48px] font-bold text-warm-cream leading-tight mt-8 mb-8">
          What Our Customers<br />Say About Us
        </h2>

        <div className="inline-flex items-center gap-2 bg-primary-gold/10 border border-primary-gold/20 rounded-full px-5 py-2 mb-16">
          <Star size={14} className="text-primary-gold fill-primary-gold" />
          <span className="font-sans text-[14px] text-primary-gold font-medium">4.9/5 on Google (120+ reviews)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {reviews.map((review, i) => (
            <div key={i} className="bg-charcoal border border-primary-gold/10 rounded-2xl p-8 relative">
              <Quote size={48} className="text-primary-gold opacity-20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-primary-gold fill-primary-gold" />)}
              </div>
              <p className="font-sans text-[16px] text-[#B0B0B0] italic leading-[28px] mb-8">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-gold/20 flex items-center justify-center text-primary-gold font-serif text-xl font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-sans text-[16px] font-semibold text-warm-cream">{review.name}</h4>
                  <p className="font-sans text-[14px] text-primary-gold">{review.event} <span className="text-[#7A7A7A]">· {review.loc}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickQuoteSection() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/get-quote');
  };

  return (
    <section className="py-[100px] relative overflow-hidden bg-dark-surface">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,83,0.06)_0%,transparent_70%)]" />
      
      <div className="max-w-[900px] mx-auto px-6 relative z-10">
        <div className="bg-gradient-to-br from-primary-gold/10 to-primary-gold/5 border border-primary-gold/15 rounded-[24px] p-8 md:p-16 text-center shadow-2xl">
          <p className="font-accent text-[22px] text-primary-gold mb-4">Ready to celebrate?</p>
          <h2 className="font-serif text-[32px] md:text-[44px] font-bold text-warm-cream leading-tight mb-4">
            Make Your Event<br />
            <span className="text-primary-gold">Truly Unforgettable</span>
          </h2>
          <p className="font-sans text-[17px] text-[#9A9A9A] max-w-[500px] mx-auto mb-10">
            Get a personalized quote in under 2 minutes. No commitment, no hidden fees — just great food.
          </p>

          <form className="flex flex-col md:flex-row gap-4 justify-center items-center mb-6" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" className="w-full md:w-auto h-[52px] bg-white/5 border border-primary-gold/20 rounded-xl px-5 text-warm-cream font-sans focus:border-primary-gold focus:outline-none focus:ring-1 focus:ring-primary-gold/50" />
            <input type="email" placeholder="Your Email" className="w-full md:w-auto h-[52px] bg-white/5 border border-primary-gold/20 rounded-xl px-5 text-warm-cream font-sans focus:border-primary-gold focus:outline-none focus:ring-1 focus:ring-primary-gold/50" />
            <button type="submit" className="w-full md:w-auto h-[52px] bg-gold-gradient text-secondary-navy font-sans text-base font-semibold px-8 rounded-xl shadow-gold-glow hover:scale-105 transition-transform duration-200">
              Get Quote
            </button>
          </form>
          <p className="font-sans text-[13px] text-[#6A6A6A]">
            🔒 Your information is secure and never shared
          </p>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const images = [
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1593701461250-d7b2280e5a13?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1576867757603-05b1afabc4b6?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=400&auto=format&fit=crop',
  ];

  return (
    <section className="bg-rich-black py-[120px]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-sans text-[13px] font-bold tracking-[4px] text-primary-gold uppercase mb-4 relative inline-block">
            GALLERY
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-[2px] bg-primary-gold" />
          </p>
          <h2 className="font-serif text-[40px] md:text-[48px] font-bold text-warm-cream leading-tight mt-8">
            A Taste of Our<br />
            <span className="text-primary-gold">Culinary Journey</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {images.map((img, i) => (
            <div key={i} className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer">
              <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-white rounded-xl flex items-center justify-center text-white">
                  📷
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center gap-2 font-sans text-[16px] text-primary-gold hover:underline">
            📷 Follow us @harincurryhouse
          </a>
        </div>
      </div>
    </section>
  );
}
