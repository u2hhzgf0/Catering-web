import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, Clock, Users, MapPin, ChefHat, User, Mail, Phone, MessageSquare, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { OCCASIONS_DATA } from './Occasions';

const STEPS = [
  { id: 1, title: 'Event Details', icon: Calendar },
  { id: 2, title: 'Venue & Setup', icon: MapPin },
  { id: 3, title: 'Menu Preferences', icon: ChefHat },
  { id: 4, title: 'Contact Info', icon: User },
];

export function Quote() {
  const [searchParams] = useSearchParams();
  const preselectedOccasion = searchParams.get('occasion');

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    // Step 1
    date: '',
    time: '',
    guests: '',
    occasion: preselectedOccasion || '',
    // Step 2
    venue: '',
    setting: 'indoor',
    staffing: 'yes',
    // Step 3
    dietary: [] as string[],
    preferences: '',
    // Step 4
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDietaryToggle = (diet: string) => {
    setFormData(prev => ({
      ...prev,
      dietary: prev.dietary.includes(diet) 
        ? prev.dietary.filter(d => d !== diet)
        : [...prev.dietary, diet]
    }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  // Progress Bar Width
  const progress = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  if (isSubmitted) {
    return (
      <div className="bg-rich-black min-h-screen pt-[120px] pb-24 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-charcoal border border-primary-gold/20 rounded-2xl p-8 md:p-12 text-center shadow-gold-glow"
        >
          <div className="w-20 h-20 bg-primary-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-primary-gold" />
          </div>
          <h2 className="font-serif text-[32px] font-bold text-warm-cream mb-4">Quote Requested!</h2>
          <p className="font-sans text-[16px] text-[#B0B0B0] mb-8 leading-relaxed">
            Thank you, {formData.name}. We have received your catering request for your {OCCASIONS_DATA.find(o => o.id === formData.occasion)?.title || 'event'}. Our team will contact you within 24 hours with a personalized proposal.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center justify-center w-full h-[52px] bg-primary-gold/10 border border-primary-gold text-primary-gold font-sans text-[16px] font-bold rounded-xl hover:bg-primary-gold hover:text-secondary-navy transition-colors"
          >
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-rich-black min-h-screen pt-[100px] md:pt-[140px] pb-24 md:pb-[100px]">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-[40px] md:text-[56px] font-bold text-warm-cream mb-4 leading-tight"
          >
            Get a <span className="text-gradient-gold">Free Quote</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-[16px] md:text-[18px] text-[#B0B0B0] max-w-[600px] mx-auto"
          >
            Tell us about your event, and we'll craft a bespoke culinary experience tailored to your needs.
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4 relative">
            {/* Background Line */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 z-0" />
            {/* Active Line */}
            <motion.div 
              className="absolute top-1/2 left-0 h-[2px] bg-primary-gold -translate-y-1/2 z-0"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
            
            {/* Steps */}
            {STEPS.map((step, index) => {
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              const Icon = step.icon;
              
              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                  <div 
                    className={cn(
                      "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                      isActive ? "bg-primary-gold border-primary-gold text-secondary-navy shadow-[0_0_15px_rgba(212,168,83,0.4)]" : 
                      isCompleted ? "bg-primary-gold/20 border-primary-gold text-primary-gold" : 
                      "bg-charcoal border-white/20 text-[#7A7A7A]"
                    )}
                  >
                    {isCompleted ? <CheckCircle2 size={20} /> : <Icon size={20} />}
                  </div>
                  <span className={cn(
                    "font-sans text-[12px] md:text-[14px] font-medium hidden sm:block absolute -bottom-6 whitespace-nowrap",
                    isActive || isCompleted ? "text-primary-gold" : "text-[#7A7A7A]"
                  )}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-charcoal border border-primary-gold/10 rounded-2xl p-6 md:p-10 shadow-card relative overflow-hidden">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              
              {/* STEP 1: EVENT DETAILS */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="font-serif text-[24px] font-bold text-warm-cream mb-6 flex items-center gap-2">
                    <Calendar className="text-primary-gold" size={24} /> Event Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Occasion Type *</label>
                      <select 
                        name="occasion" 
                        value={formData.occasion} 
                        onChange={handleInputChange}
                        required
                        className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl px-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none appearance-none"
                      >
                        <option value="" disabled className="bg-charcoal text-[#7A7A7A]">Select Occasion</option>
                        {OCCASIONS_DATA.map(occ => (
                          <option key={occ.id} value={occ.id} className="bg-charcoal">{occ.title}</option>
                        ))}
                        <option value="other" className="bg-charcoal">Other</option>
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Estimated Guests *</label>
                      <div className="relative">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" size={18} />
                        <input 
                          type="number" 
                          name="guests" 
                          value={formData.guests} 
                          onChange={handleInputChange}
                          required
                          min="10"
                          placeholder="e.g. 50"
                          className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A]"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Event Date *</label>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" size={18} />
                        <input 
                          type="date" 
                          name="date" 
                          value={formData.date} 
                          onChange={handleInputChange}
                          required
                          className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none [color-scheme:dark]"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Event Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" size={18} />
                        <input 
                          type="time" 
                          name="time" 
                          value={formData.time} 
                          onChange={handleInputChange}
                          className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none [color-scheme:dark]"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: VENUE & SETUP */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="font-serif text-[24px] font-bold text-warm-cream mb-6 flex items-center gap-2">
                    <MapPin className="text-primary-gold" size={24} /> Venue & Setup
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Venue Address or Area *</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-4 text-[#7A7A7A]" size={18} />
                        <textarea 
                          name="venue" 
                          value={formData.venue} 
                          onChange={handleInputChange}
                          required
                          placeholder="Enter full address or general area (e.g., Central London)"
                          className="w-full h-[100px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 pt-3 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A] resize-none"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="font-sans text-[14px] text-[#B0B0B0]">Setting</label>
                        <div className="flex gap-4">
                          <label className="flex-1 cursor-pointer">
                            <input type="radio" name="setting" value="indoor" checked={formData.setting === 'indoor'} onChange={handleInputChange} className="peer sr-only" />
                            <div className="h-[52px] flex items-center justify-center border border-white/10 rounded-xl peer-checked:border-primary-gold peer-checked:bg-primary-gold/10 peer-checked:text-primary-gold text-[#B0B0B0] transition-all">
                              Indoor
                            </div>
                          </label>
                          <label className="flex-1 cursor-pointer">
                            <input type="radio" name="setting" value="outdoor" checked={formData.setting === 'outdoor'} onChange={handleInputChange} className="peer sr-only" />
                            <div className="h-[52px] flex items-center justify-center border border-white/10 rounded-xl peer-checked:border-primary-gold peer-checked:bg-primary-gold/10 peer-checked:text-primary-gold text-[#B0B0B0] transition-all">
                              Outdoor
                            </div>
                          </label>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <label className="font-sans text-[14px] text-[#B0B0B0]">Require Staffing?</label>
                        <div className="flex gap-4">
                          <label className="flex-1 cursor-pointer">
                            <input type="radio" name="staffing" value="yes" checked={formData.staffing === 'yes'} onChange={handleInputChange} className="peer sr-only" />
                            <div className="h-[52px] flex items-center justify-center border border-white/10 rounded-xl peer-checked:border-primary-gold peer-checked:bg-primary-gold/10 peer-checked:text-primary-gold text-[#B0B0B0] transition-all">
                              Yes
                            </div>
                          </label>
                          <label className="flex-1 cursor-pointer">
                            <input type="radio" name="staffing" value="no" checked={formData.staffing === 'no'} onChange={handleInputChange} className="peer sr-only" />
                            <div className="h-[52px] flex items-center justify-center border border-white/10 rounded-xl peer-checked:border-primary-gold peer-checked:bg-primary-gold/10 peer-checked:text-primary-gold text-[#B0B0B0] transition-all">
                              No (Drop-off)
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: MENU PREFERENCES */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="font-serif text-[24px] font-bold text-warm-cream mb-6 flex items-center gap-2">
                    <ChefHat className="text-primary-gold" size={24} /> Menu Preferences
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Dietary Requirements (Select all that apply)</label>
                      <div className="flex flex-wrap gap-3">
                        {['Vegetarian', 'Vegan', 'Halal', 'Gluten-Free', 'Nut-Free', 'Dairy-Free'].map(diet => (
                          <button
                            key={diet}
                            type="button"
                            onClick={() => handleDietaryToggle(diet)}
                            className={cn(
                              "px-4 py-2 rounded-full font-sans text-[14px] border transition-all",
                              formData.dietary.includes(diet)
                                ? "bg-primary-gold/20 border-primary-gold text-primary-gold"
                                : "bg-white/5 border-white/10 text-[#7A7A7A] hover:bg-white/10"
                            )}
                          >
                            {diet}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Specific Dishes or Preferences</label>
                      <textarea 
                        name="preferences" 
                        value={formData.preferences} 
                        onChange={handleInputChange}
                        placeholder="E.g., We definitely want Butter Chicken and a live Chaat counter..."
                        className="w-full h-[120px] bg-white/5 border border-white/10 rounded-xl p-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A] resize-none"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: CONTACT INFO */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="font-serif text-[24px] font-bold text-warm-cream mb-6 flex items-center gap-2">
                    <User className="text-primary-gold" size={24} /> Contact Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" size={18} />
                        <input 
                          type="text" 
                          name="name" 
                          value={formData.name} 
                          onChange={handleInputChange}
                          required
                          placeholder="John Doe"
                          className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A]"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" size={18} />
                        <input 
                          type="email" 
                          name="email" 
                          value={formData.email} 
                          onChange={handleInputChange}
                          required
                          placeholder="john@example.com"
                          className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A]"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2 md:col-span-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A7A7A]" size={18} />
                        <input 
                          type="tel" 
                          name="phone" 
                          value={formData.phone} 
                          onChange={handleInputChange}
                          required
                          placeholder="+44 7700 900000"
                          className="w-full h-[52px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A]"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2 md:col-span-2">
                      <label className="font-sans text-[14px] text-[#B0B0B0]">Additional Notes</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 text-[#7A7A7A]" size={18} />
                        <textarea 
                          name="notes" 
                          value={formData.notes} 
                          onChange={handleInputChange}
                          placeholder="Any other details we should know?"
                          className="w-full h-[100px] bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 pt-3 text-warm-cream font-sans text-[15px] focus:border-primary-gold focus:outline-none placeholder:text-[#6A6A6A] resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-10 pt-6 border-t border-white/10 flex justify-between items-center">
              {currentStep > 1 ? (
                <button 
                  type="button" 
                  onClick={prevStep}
                  className="flex items-center gap-2 text-[#B0B0B0] hover:text-warm-cream font-sans text-[15px] font-medium transition-colors"
                >
                  <ChevronLeft size={18} /> Back
                </button>
              ) : <div />}
              
              {currentStep < STEPS.length ? (
                <button 
                  type="button" 
                  onClick={nextStep}
                  className="flex items-center gap-2 bg-primary-gold/10 border border-primary-gold text-primary-gold hover:bg-primary-gold hover:text-secondary-navy font-sans text-[15px] font-bold px-6 py-3 rounded-xl transition-colors"
                >
                  Next Step <ChevronRight size={18} />
                </button>
              ) : (
                <button 
                  type="submit"
                  className="flex items-center gap-2 bg-gold-gradient text-secondary-navy font-sans text-[16px] font-bold px-8 py-3 rounded-xl shadow-gold-glow hover:scale-[1.02] transition-transform"
                >
                  Submit Request <CheckCircle2 size={18} />
                </button>
              )}
            </div>
          </form>
        </div>
        
      </div>
    </div>
  );
}
