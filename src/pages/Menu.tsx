import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Heart, ChevronDown, Plus, Minus, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

// --- Mock Data ---
const CATEGORIES = ['All', 'Starters', 'Main Course', 'Biryani', 'Breads', 'Desserts', 'Drinks', 'Sides'];
const DIETARY = [
  { id: 'veg', label: 'Veg', icon: '🟢', color: 'border-success-green bg-success-green/10 text-success-green' },
  { id: 'non-veg', label: 'Non-Veg', icon: '🔴', color: 'border-spice-red bg-spice-red/10 text-spice-red' },
  { id: 'vegan', label: 'Vegan', icon: '🌱', color: 'border-green-500 bg-green-500/10 text-green-500' },
  { id: 'halal', label: 'Halal', icon: '☪', color: 'border-blue-400 bg-blue-400/10 text-blue-400' },
  { id: 'gf', label: 'Gluten-Free', icon: '🚫', color: 'border-warning-orange bg-warning-orange/10 text-warning-orange' },
];

const MOCK_DISHES = [
  {
    id: 1,
    name: 'Butter Chicken Masala',
    category: 'Main Course',
    desc: 'Tender chicken simmered in rich, creamy tomato sauce with aromatic spices and butter.',
    price: 12.50,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop',
    dietary: ['non-veg', 'halal'],
    rating: 4.8,
    ingredients: 'Chicken, Tomatoes, Butter, Cream, Cashews, Garam Masala',
    allergens: ['Dairy', 'Nuts'],
    minOrder: 10,
  },
  {
    id: 2,
    name: 'Paneer Tikka Masala',
    category: 'Main Course',
    desc: 'Rich, creamy cottage cheese cubes marinated in aromatic spices, grilled to perfection.',
    price: 11.50,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=800&auto=format&fit=crop',
    dietary: ['veg', 'gf'],
    rating: 4.9,
    ingredients: 'Paneer, Tomatoes, Cream, Cashews, Kasuri Methi, Garam Masala',
    allergens: ['Dairy', 'Nuts'],
    minOrder: 10,
  },
  {
    id: 3,
    name: 'Vegetable Samosa',
    category: 'Starters',
    desc: 'Crispy pastry filled with spiced potatoes and peas, served with mint chutney.',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop',
    dietary: ['veg', 'vegan'],
    rating: 4.7,
    ingredients: 'Potatoes, Peas, Pastry, Spices',
    allergens: ['Gluten'],
    minOrder: 20,
  },
  {
    id: 4,
    name: 'Lamb Biryani',
    category: 'Biryani',
    desc: 'Fragrant basmati rice cooked with tender lamb pieces and a blend of secret spices.',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
    dietary: ['non-veg', 'halal', 'gf'],
    rating: 4.9,
    ingredients: 'Basmati Rice, Lamb, Saffron, Spices, Yogurt',
    allergens: ['Dairy'],
    minOrder: 15,
  },
  {
    id: 5,
    name: 'Garlic Naan',
    category: 'Breads',
    desc: 'Soft, fluffy bread baked in tandoor, brushed with garlic butter.',
    price: 3.50,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop',
    dietary: ['veg'],
    rating: 4.8,
    ingredients: 'Flour, Yeast, Garlic, Butter',
    allergens: ['Gluten', 'Dairy'],
    minOrder: 10,
  },
  {
    id: 6,
    name: 'Gulab Jamun',
    category: 'Desserts',
    desc: 'Sweet milk dumplings soaked in rose-scented syrup.',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1593701461250-d7b2280e5a13?q=80&w=800&auto=format&fit=crop',
    dietary: ['veg'],
    rating: 4.6,
    ingredients: 'Milk solids, Sugar, Rose water, Cardamom',
    allergens: ['Dairy', 'Gluten'],
    minOrder: 20,
  }
];

export function Menu() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDietary, setActiveDietary] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('Popular');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<typeof MOCK_DISHES[0] | null>(null);
  const [savedDishes, setSavedDishes] = useState<number[]>([]);

  // Filter Logic
  const filteredDishes = MOCK_DISHES.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dish.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || dish.category === activeCategory;
    const matchesDietary = activeDietary.length === 0 || activeDietary.every(d => dish.dietary.includes(d));
    return matchesSearch && matchesCategory && matchesDietary;
  });

  // Sort Logic (Simplified for mock data)
  const sortedDishes = [...filteredDishes].sort((a, b) => {
    if (sortBy === 'Price Low-High') return a.price - b.price;
    if (sortBy === 'Price High-Low') return b.price - a.price;
    if (sortBy === 'A-Z') return a.name.localeCompare(b.name);
    return b.rating - a.rating; // Default to Popular (rating)
  });

  const toggleDietary = (id: string) => {
    setActiveDietary(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const toggleSave = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setSavedDishes(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedDish) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedDish]);

  return (
    <div className="bg-rich-black min-h-screen pb-24 md:pb-0">
      {/* SECTION 1: PAGE HERO */}
      <section className="relative h-[280px] md:h-[350px] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1920&auto=format&fit=crop" 
            alt="Menu Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-rich-black/30 to-rich-black/95" />
        </div>
        
        <div className="relative z-10 mt-[80px]">
          <div className="font-sans text-[13px] mb-4">
            <Link to="/" className="text-[#7A7A7A] hover:text-warm-cream transition-colors">Home</Link>
            <span className="text-[#7A7A7A] mx-2">/</span>
            <span className="text-primary-gold">Menu</span>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-[40px] md:text-[52px] font-bold text-warm-cream mb-4 leading-tight"
          >
            Our Curated Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-sans text-[16px] md:text-[18px] text-[#B0B0B0] max-w-[500px] mx-auto"
          >
            Handcrafted dishes made with authentic spices and the freshest ingredients
          </motion.p>
        </div>
      </section>

      {/* SECTION 2: STICKY FILTER & SEARCH BAR */}
      <section className="sticky top-[80px] z-[90] bg-rich-black/95 backdrop-blur-[20px] border-b border-primary-gold/10 py-4">
        <div className="max-w-7xl mx-auto px-6">
          {/* Search Bar */}
          <div className="relative max-w-[500px] mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" />
            <input 
              type="text"
              placeholder="Search for dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-[48px] bg-white/5 border border-primary-gold/15 rounded-full pl-12 pr-10 text-[14px] text-warm-cream placeholder:text-[#6A6A6A] focus:border-primary-gold focus:shadow-gold-glow focus:outline-none transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A7A7A] hover:text-warm-cream"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex overflow-x-auto hide-scrollbar gap-2 mt-4 justify-start md:justify-center md:flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "whitespace-nowrap px-5 py-2.5 rounded-full font-sans text-[14px] font-medium transition-all duration-300 border",
                  activeCategory === cat 
                    ? "bg-primary-gold/15 border-primary-gold text-primary-gold" 
                    : "bg-white/5 border-white/10 text-[#7A7A7A] hover:bg-white/10"
                )}
              >
                {cat === 'All' ? '★ ' : ''}{cat}
              </button>
            ))}
          </div>

          {/* Dietary Toggles */}
          <div className="flex overflow-x-auto hide-scrollbar gap-3 mt-3 justify-start md:justify-center">
            {DIETARY.map(diet => {
              const isActive = activeDietary.includes(diet.id);
              return (
                <button
                  key={diet.id}
                  onClick={() => toggleDietary(diet.id)}
                  className={cn(
                    "whitespace-nowrap px-4 py-2 rounded-full font-sans text-[13px] font-medium transition-all duration-300 border flex items-center gap-1.5",
                    isActive 
                      ? diet.color
                      : "bg-white/5 border-white/10 text-[#7A7A7A] hover:bg-white/10"
                  )}
                >
                  <span>{diet.icon}</span> {diet.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: MENU GRID */}
      <section className="py-12 md:py-[120px] bg-rich-black min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Results Count & Sort */}
          <div className="flex justify-between items-center mb-8">
            <span className="font-sans text-[14px] text-[#7A7A7A]">
              Showing {sortedDishes.length} dishes
            </span>
            <div className="relative">
              <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="font-sans text-[14px] text-primary-gold flex items-center gap-1"
              >
                Sort by: {sortBy} <ChevronDown size={14} />
              </button>
              {isSortOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-charcoal border border-primary-gold/10 rounded-xl shadow-card overflow-hidden z-20">
                  {['Popular', 'Price Low-High', 'Price High-Low', 'A-Z'].map(option => (
                    <button
                      key={option}
                      onClick={() => { setSortBy(option); setIsSortOpen(false); }}
                      className={cn(
                        "w-full text-left px-4 py-3 font-sans text-[14px] hover:bg-white/5 transition-colors",
                        sortBy === option ? "text-primary-gold bg-primary-gold/5" : "text-[#B0B0B0]"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Grid */}
          {sortedDishes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedDishes.map(dish => {
                const isSaved = savedDishes.includes(dish.id);
                const mainDietary = DIETARY.find(d => dish.dietary.includes(d.id));

                return (
                  <motion.div
                    key={dish.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedDish(dish)}
                    className="bg-charcoal border border-primary-gold/10 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] hover:border-primary-gold/20 flex flex-col"
                  >
                    {/* Image Area */}
                    <div className="relative h-[200px] md:h-[220px] overflow-hidden shrink-0">
                      <img 
                        src={dish.image} 
                        alt={dish.name} 
                        className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      {/* Dietary Badge */}
                      {mainDietary && (
                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1">
                          <span className="text-[12px] font-bold text-white">{mainDietary.icon} {mainDietary.label.toUpperCase()}</span>
                        </div>
                      )}
                      {/* Save Button */}
                      <button 
                        onClick={(e) => toggleSave(e, dish.id)}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm hover:bg-black/70 transition-colors"
                      >
                        <Heart 
                          size={18} 
                          className={cn("transition-colors", isSaved ? "fill-spice-red text-spice-red" : "text-warm-cream")} 
                        />
                      </button>
                    </div>

                    {/* Content Area */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="font-sans text-[11px] font-bold text-primary-gold tracking-[2px] uppercase mb-2">
                        {dish.category}
                      </div>
                      <h3 className="font-serif text-[22px] font-bold text-warm-cream mb-2 line-clamp-1">
                        {dish.name}
                      </h3>
                      <p className="font-sans text-[14px] text-[#9A9A9A] line-clamp-2 leading-[22px] mb-4 flex-1">
                        {dish.desc}
                      </p>
                      
                      {/* Bottom Row */}
                      <div className="flex justify-between items-center mt-auto pt-2">
                        <div>
                          <span className="font-serif text-[24px] font-bold text-primary-gold">£{dish.price.toFixed(2)}</span>
                          <span className="font-sans text-[13px] text-[#7A7A7A]">/person</span>
                          {dish.minOrder && (
                            <div className="font-sans text-[12px] text-[#6A6A6A] mt-1">
                              👥 Min {dish.minOrder} persons
                            </div>
                          )}
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); /* Add to quote logic */ }}
                          className="bg-primary-gold/10 border border-primary-gold text-primary-gold font-sans text-[14px] font-semibold px-5 py-2.5 rounded-xl group-hover:bg-primary-gold group-hover:text-secondary-navy transition-colors duration-300"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-[64px] mb-4 opacity-50">🍽</div>
              <h3 className="font-serif text-[24px] font-bold text-warm-cream mb-2">No dishes found</h3>
              <p className="font-sans text-[16px] text-[#9A9A9A] mb-6">Try adjusting your filters or search terms</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); setActiveDietary([]); }}
                className="text-primary-gold font-sans text-[15px] font-semibold hover:underline"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* DISH DETAIL MODAL */}
      <AnimatePresence>
        {selectedDish && (
          <DishModal 
            dish={selectedDish} 
            onClose={() => setSelectedDish(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function DishModal({ dish, onClose }: { dish: typeof MOCK_DISHES[0], onClose: () => void }) {
  const [qty, setQty] = useState(dish.minOrder || 10);
  const mainDietary = DIETARY.find(d => dish.dietary.includes(d.id));

  return (
    <div className="fixed inset-0 z-[2000] flex items-end md:items-center justify-center">
      {/* Overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      
      {/* Modal Content */}
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-[900px] max-h-[90vh] md:max-h-[85vh] bg-[#1C1C1C] md:rounded-[20px] rounded-t-[24px] border border-primary-gold/10 overflow-hidden flex flex-col md:flex-row shadow-2xl"
      >
        {/* Mobile Drag Handle */}
        <div className="md:hidden w-full flex justify-center pt-3 pb-1 absolute top-0 z-50">
          <div className="w-10 h-1.5 bg-white/20 rounded-full" />
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-[#7A7A7A] hover:bg-white/10 hover:text-warm-cream transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 h-[250px] md:h-auto shrink-0 relative">
          <img 
            src={dish.image} 
            alt={dish.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] to-transparent md:hidden" />
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto custom-scrollbar flex flex-col">
          {mainDietary && (
            <div className="inline-flex items-center gap-1 bg-black/40 px-3 py-1 rounded-full mb-4 w-fit border border-white/5">
              <span className="text-[12px] font-bold text-white">{mainDietary.icon} {mainDietary.label}</span>
            </div>
          )}
          
          <div className="font-sans text-[11px] font-bold text-primary-gold tracking-[2px] uppercase mb-2">
            {dish.category}
          </div>
          
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-warm-cream mb-2 leading-tight">
            {dish.name}
          </h2>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(dish.rating) ? "text-primary-gold fill-primary-gold" : "text-primary-gold/30"} />
              ))}
            </div>
            <span className="font-sans text-[14px] text-[#7A7A7A]">({dish.rating})</span>
          </div>
          
          <p className="font-sans text-[15px] text-[#B0B0B0] leading-[26px] mb-6">
            {dish.desc}
          </p>
          
          <hr className="border-white/10 mb-6" />
          
          {/* Details Section */}
          <div className="mb-6 space-y-4">
            <div>
              <h4 className="font-sans text-[14px] font-semibold text-warm-cream mb-1">Ingredients:</h4>
              <p className="font-sans text-[13px] text-[#7A7A7A]">{dish.ingredients}</p>
            </div>
            
            {dish.allergens.length > 0 && (
              <div className="bg-warning-orange/10 border border-warning-orange/20 rounded-lg p-3 inline-block">
                <span className="font-sans text-[13px] text-warning-orange flex items-center gap-2">
                  ⚠️ Contains: {dish.allergens.join(', ')}
                </span>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 pt-2">
              {dish.dietary.map(dId => {
                const diet = DIETARY.find(d => d.id === dId);
                return diet ? (
                  <span key={dId} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 font-sans text-[12px] text-[#B0B0B0]">
                    {diet.icon} {diet.label}
                  </span>
                ) : null;
              })}
            </div>
          </div>
          
          <hr className="border-white/10 mb-6" />
          
          {/* Price & Order */}
          <div className="mt-auto">
            <div className="flex justify-between items-end mb-6">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-[32px] font-bold text-primary-gold">£{dish.price.toFixed(2)}</span>
                  <span className="font-sans text-[16px] text-[#7A7A7A]">/person</span>
                </div>
                {dish.minOrder && (
                  <div className="font-sans text-[14px] text-[#9A9A9A] mt-1">
                    👥 Minimum {dish.minOrder} persons
                  </div>
                )}
              </div>
              
              {/* Qty Selector */}
              <div className="flex items-center bg-white/5 border border-primary-gold/20 rounded-xl h-12">
                <button 
                  onClick={() => setQty(Math.max(dish.minOrder || 1, qty - 1))}
                  className="w-12 h-full flex items-center justify-center text-primary-gold hover:bg-primary-gold/10 rounded-l-xl transition-colors"
                >
                  <Minus size={18} />
                </button>
                <div className="w-12 text-center font-serif text-[20px] font-bold text-warm-cream">
                  {qty}
                </div>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="w-12 h-full flex items-center justify-center text-primary-gold hover:bg-primary-gold/10 rounded-r-xl transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
            
            <button className="w-full h-[56px] bg-gold-gradient text-secondary-navy font-sans text-[17px] font-semibold rounded-xl shadow-gold-glow hover:scale-[1.02] hover:brightness-110 active:scale-98 transition-all duration-200">
              🍽 Add to Quote — £{(dish.price * qty).toFixed(2)}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
