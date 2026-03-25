import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Clock, CalendarDays, Utensils } from 'lucide-react';
import Lottie from 'lottie-react';

// A simple success checkmark animation JSON (minimal version for inline use)
const successAnimationData = {
  "v": "5.5.2",
  "fr": 60,
  "ip": 0,
  "op": 60,
  "w": 100,
  "h": 100,
  "nm": "Success Check",
  "ddd": 0,
  "assets": [],
  "layers": [
    {
      "ddd": 0,
      "ind": 1,
      "ty": 4,
      "nm": "Check",
      "sr": 1,
      "ks": {
        "o": { "a": 0, "k": 100, "ix": 11 },
        "r": { "a": 0, "k": 0, "ix": 10 },
        "p": { "a": 0, "k": [50, 50, 0], "ix": 2 },
        "a": { "a": 0, "k": [0, 0, 0], "ix": 1 },
        "s": { "a": 0, "k": [100, 100, 100], "ix": 6 }
      },
      "ao": 0,
      "shapes": [
        {
          "ty": "gr",
          "it": [
            {
              "ind": 0,
              "ty": "sh",
              "ix": 1,
              "ks": {
                "a": 0,
                "k": {
                  "i": [[0, 0], [0, 0], [0, 0]],
                  "o": [[0, 0], [0, 0], [0, 0]],
                  "v": [[-20, 0], [-5, 15], [25, -15]],
                  "c": false
                },
                "ix": 2
              },
              "nm": "Path 1",
              "mn": "ADBE Vector Shape - Group",
              "hd": false
            },
            {
              "ty": "st",
              "c": { "a": 0, "k": [0.15, 0.68, 0.38, 1], "ix": 3 },
              "o": { "a": 0, "k": 100, "ix": 4 },
              "w": { "a": 0, "k": 8, "ix": 5 },
              "lc": 2,
              "lj": 2,
              "bm": 0,
              "nm": "Stroke 1",
              "mn": "ADBE Vector Graphic - Stroke",
              "hd": false
            },
            {
              "ty": "tr",
              "p": { "a": 0, "k": [0, 0], "ix": 2 },
              "a": { "a": 0, "k": [0, 0], "ix": 1 },
              "s": { "a": 0, "k": [100, 100], "ix": 3 },
              "r": { "a": 0, "k": 0, "ix": 6 },
              "o": { "a": 0, "k": 100, "ix": 7 },
              "sk": { "a": 0, "k": 0, "ix": 4 },
              "sa": { "a": 0, "k": 0, "ix": 5 },
              "nm": "Transform"
            }
          ],
          "nm": "Shape 1",
          "np": 3,
          "cix": 2,
          "bm": 0,
          "ix": 1,
          "mn": "ADBE Vector Group",
          "hd": false
        },
        {
          "ty": "tm",
          "s": { "a": 0, "k": 0, "ix": 1 },
          "e": {
            "a": 1,
            "k": [
              { "i": { "x": [0.833], "y": [0.833] }, "o": { "x": [0.167], "y": [0.167] }, "t": 0, "s": [0] },
              { "t": 30, "s": [100] }
            ],
            "ix": 2
          },
          "o": { "a": 0, "k": 0, "ix": 3 },
          "m": 1,
          "ix": 2,
          "nm": "Trim Paths 1",
          "mn": "ADBE Vector Filter - Trim",
          "hd": false
        }
      ],
      "ip": 0,
      "op": 60,
      "st": 0,
      "bm": 0
    }
  ]
};

export function ContactFormSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', phone: '', subject: 'general', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="py-24 bg-warm-cream text-charcoal relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="mb-10">
              <span className="text-primary-dark-gold font-sans tracking-[0.2em] text-sm uppercase mb-4 block">
                Send a Message
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-deep-blue mb-6">
                How can we <span className="italic text-primary-dark-gold">help?</span>
              </h2>
              <p className="text-charcoal/80 font-sans text-lg">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="relative">
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-warm-cream/95 backdrop-blur-sm border border-success-green/20 p-8 text-center"
                  >
                    <div className="w-32 h-32 mb-4">
                      <Lottie animationData={successAnimationData} loop={false} />
                    </div>
                    <h3 className="text-2xl font-serif text-deep-blue mb-2">Message Sent!</h3>
                    <p className="font-sans text-charcoal/70">
                      Thank you for reaching out. We'll get back to you shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-sans text-deep-blue/80 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full bg-off-white border border-primary-gold/30 rounded-none px-4 py-3 text-charcoal focus:outline-none focus:border-primary-dark-gold focus:ring-1 focus:ring-primary-dark-gold transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-sans text-deep-blue/80 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full bg-off-white border border-primary-gold/30 rounded-none px-4 py-3 text-charcoal focus:outline-none focus:border-primary-dark-gold focus:ring-1 focus:ring-primary-dark-gold transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-sans text-deep-blue/80 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full bg-off-white border border-primary-gold/30 rounded-none px-4 py-3 text-charcoal focus:outline-none focus:border-primary-dark-gold focus:ring-1 focus:ring-primary-dark-gold transition-colors"
                      placeholder="+44 20 1234 5678"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="block text-sm font-sans text-deep-blue/80 uppercase tracking-wider">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      className="w-full bg-off-white border border-primary-gold/30 rounded-none px-4 py-3 text-charcoal focus:outline-none focus:border-primary-dark-gold focus:ring-1 focus:ring-primary-dark-gold transition-colors appearance-none"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="reservation">Table Reservation</option>
                      <option value="catering">Event Catering</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-sans text-deep-blue/80 uppercase tracking-wider">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-off-white border border-primary-gold/30 rounded-none px-4 py-3 text-charcoal focus:outline-none focus:border-primary-dark-gold focus:ring-1 focus:ring-primary-dark-gold transition-colors resize-none"
                    placeholder="How can we help you today?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-primary-gold text-rich-black font-sans uppercase tracking-widest text-sm font-semibold overflow-hidden transition-all hover:bg-primary-dark-gold disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Info & Hours */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 space-y-12"
          >
            {/* Hours Table */}
            <div className="bg-white p-8 border border-primary-gold/20 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/5 rounded-full blur-2xl -mr-10 -mt-10" />
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <Clock className="w-6 h-6 text-primary-dark-gold" />
                <h3 className="text-2xl font-serif text-deep-blue">Opening Hours</h3>
              </div>
              
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center border-b border-charcoal/10 pb-3">
                  <span className="font-sans text-charcoal/80">Monday - Thursday</span>
                  <span className="font-sans font-medium text-deep-blue">17:00 - 22:30</span>
                </div>
                <div className="flex justify-between items-center border-b border-charcoal/10 pb-3">
                  <span className="font-sans text-charcoal/80">Friday</span>
                  <span className="font-sans font-medium text-deep-blue">17:00 - 23:00</span>
                </div>
                <div className="flex justify-between items-center border-b border-charcoal/10 pb-3">
                  <span className="font-sans text-charcoal/80">Saturday</span>
                  <span className="font-sans font-medium text-deep-blue">12:00 - 23:00</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span className="font-sans text-charcoal/80">Sunday</span>
                  <span className="font-sans font-medium text-deep-blue">12:00 - 22:00</span>
                </div>
              </div>
            </div>

            {/* Quick Links / Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 border border-primary-gold/20 flex flex-col items-center text-center group hover:border-primary-gold transition-colors">
                <div className="w-12 h-12 rounded-full bg-warm-cream flex items-center justify-center mb-4 group-hover:bg-primary-gold/10 transition-colors">
                  <CalendarDays className="w-6 h-6 text-primary-dark-gold" />
                </div>
                <h4 className="font-serif text-lg text-deep-blue mb-2">Events</h4>
                <p className="font-sans text-sm text-charcoal/70">Book our private dining room for your next celebration.</p>
              </div>
              
              <div className="bg-white p-6 border border-primary-gold/20 flex flex-col items-center text-center group hover:border-primary-gold transition-colors">
                <div className="w-12 h-12 rounded-full bg-warm-cream flex items-center justify-center mb-4 group-hover:bg-primary-gold/10 transition-colors">
                  <Utensils className="w-6 h-6 text-primary-dark-gold" />
                </div>
                <h4 className="font-serif text-lg text-deep-blue mb-2">Catering</h4>
                <p className="font-sans text-sm text-charcoal/70">Bring the taste of Harin to your home or office.</p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
