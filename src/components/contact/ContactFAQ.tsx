import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "Do I need to make a reservation?",
    answer: "While we do accept walk-ins, we highly recommend making a reservation, especially for dinner on weekends. You can easily book a table through our website or by calling us directly."
  },
  {
    question: "Do you cater to dietary requirements?",
    answer: "Yes, we offer a wide range of vegetarian, vegan, and gluten-free options. Please inform your server of any allergies or dietary restrictions when you arrive, and our chefs will be happy to accommodate you."
  },
  {
    question: "Is there a dress code?",
    answer: "Our dress code is smart casual. We want our guests to feel comfortable while enjoying their dining experience with us."
  },
  {
    question: "Do you offer private dining or event catering?",
    answer: "Absolutely. We have a private dining room that can accommodate up to 30 guests, perfect for celebrations and corporate events. We also offer off-site catering services. Please contact us for more details."
  },
  {
    question: "Is the restaurant wheelchair accessible?",
    answer: "Yes, our main dining area and restrooms are fully wheelchair accessible. If you have specific requirements, please let us know when booking so we can ensure the best possible experience."
  }
];

export function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-rich-black text-off-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#D4A853 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-gold font-sans tracking-[0.2em] text-sm uppercase mb-4 block">
            Common Questions
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-off-white mb-6">
            Frequently Asked <span className="italic text-primary-gold">Questions</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-primary-gold/20 bg-dark-surface overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-gold focus-visible:ring-opacity-50"
                aria-expanded={openIndex === index}
              >
                <span className="font-serif text-lg md:text-xl text-off-white pr-8">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="shrink-0 text-primary-gold"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-2">
                      <p className="font-sans text-off-white/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
