import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Occasions', path: '/occasions' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const isDismissed = localStorage.getItem('announcementDismissed');
    if (isDismissed) {
      setShowAnnouncement(false);
    }
  }, []);

  const dismissAnnouncement = () => {
    setShowAnnouncement(false);
    localStorage.setItem('announcementDismissed', 'true');
  };

  return (
    <>
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 40, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-[1001] flex items-center justify-center bg-[length:200%_100%] bg-gold-gradient animate-[shimmer_3s_linear_infinite]"
          >
            <div className="flex items-center justify-between w-full max-w-7xl px-6">
              <span className="text-secondary-navy font-sans text-sm font-semibold text-center flex-1">
                🪔 Diwali Special: Book before Oct 15 & get FREE dessert platter for 50+ guests!
              </span>
              <button onClick={dismissAnnouncement} className="text-secondary-navy hover:opacity-70 p-1">
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={cn(
          'fixed left-0 right-0 z-[1000] transition-all duration-300 border-b border-primary-gold/10',
          showAnnouncement ? 'top-[40px]' : 'top-0',
          isScrolled
            ? 'h-[72px] bg-rich-black/95 backdrop-blur-[20px] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
            : 'h-[80px] bg-rich-black/85 backdrop-blur-[20px] saturate-[180%]'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="text-primary-gold text-2xl">🍛</div>
            <div className="font-serif text-[20px] font-bold text-white leading-tight">
              HARIN<br />CURRY HOUSE
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'relative font-sans text-[15px] font-medium transition-all duration-200 group',
                    isActive ? 'text-primary-gold font-semibold' : 'text-off-white hover:text-primary-gold hover:-translate-y-[2px]'
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      'absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-gold transition-transform duration-200',
                      isActive ? 'scale-100' : 'scale-0 group-hover:scale-100'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+441234567890" className="flex items-center gap-2 text-primary-gold font-sans text-base font-semibold hover:underline">
              <Phone size={18} />
              Call Now
            </a>
            <Link
              to="/get-quote"
              className="bg-gold-gradient text-secondary-navy font-sans text-base font-semibold px-6 py-2.5 rounded-xl shadow-gold-glow hover:scale-105 hover:brightness-110 active:scale-98 transition-all duration-200"
            >
              🍽 Get Free Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-primary-gold p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed inset-0 z-[2000] bg-rich-black flex flex-col"
          >
            <div className="flex justify-end p-6">
              <button
                className="text-primary-gold flex items-center gap-2 font-sans text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={28} /> Close
              </button>
            </div>
            
            <div className="flex-1 flex flex-col px-8 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="border-b border-primary-gold/20"
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-6 font-serif text-[28px] text-warm-cream"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + NAV_LINKS.length * 0.08 }}
                className="border-b border-primary-gold/20"
              >
                <Link
                  to="/get-quote"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-6 font-serif text-[28px] text-warm-cream"
                >
                  📋 Get Quote
                </Link>
              </motion.div>

              <div className="mt-auto pb-12 flex flex-col gap-4">
                <a
                  href="tel:+441234567890"
                  className="flex items-center justify-center gap-2 bg-transparent border border-primary-gold text-primary-gold font-sans text-lg font-semibold py-4 rounded-xl"
                >
                  📞 +44 123 456 7890
                </a>
                <a
                  href="https://wa.me/441234567890"
                  className="flex items-center justify-center gap-2 bg-success-green text-white font-sans text-lg font-semibold py-4 rounded-xl"
                >
                  💬 WhatsApp Us
                </a>
                
                <div className="flex justify-center gap-6 mt-6">
                  {['📘', '📷', '🐦', '▶️'].map((icon, i) => (
                    <button key={i} className="text-2xl text-primary-gold hover:scale-110 transition-transform">
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
