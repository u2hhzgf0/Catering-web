import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-rich-black border-t border-primary-gold/10 pt-20 pb-8 md:pb-8 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="text-primary-gold text-2xl">🍛</div>
              <div className="font-serif text-[20px] font-bold text-white leading-tight">
                HARIN<br />CURRY HOUSE
              </div>
            </Link>
            <p className="font-accent text-primary-gold text-base mt-2">
              Crafting authentic flavors for every celebration since 2010
            </p>
            <p className="font-sans text-sm text-[#7A7A7A] mt-4">
              Premium Indian & Multi-Cuisine Catering for Diwali, Eid, Christmas, Weddings & Corporate Events.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="text-[#7A7A7A] hover:text-primary-gold hover:scale-110 transition-all duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-[#7A7A7A] hover:text-primary-gold hover:scale-110 transition-all duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-[#7A7A7A] hover:text-primary-gold hover:scale-110 transition-all duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[#7A7A7A] hover:text-primary-gold hover:scale-110 transition-all duration-200">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans text-base font-semibold text-warm-cream relative inline-block mb-5">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-[30px] h-[2px] bg-primary-gold" />
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Our Menu', path: '/menu' },
                { name: 'Occasions', path: '/occasions' },
                { name: 'Get a Quote', path: '/get-quote' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="font-sans text-sm text-[#7A7A7A] hover:text-primary-gold hover:translate-x-1 transition-all duration-200 flex items-center gap-2 group"
                >
                  <span className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200">→</span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans text-base font-semibold text-warm-cream relative inline-block mb-5">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-[30px] h-[2px] bg-primary-gold" />
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <MapPin size={16} className="text-primary-gold mt-1 shrink-0" />
                <span className="font-sans text-sm text-[#7A7A7A]">
                  123 High Street<br />Leicester<br />LE1 1AA
                </span>
              </div>
              <a href="tel:+441234567890" className="flex items-center gap-4 hover:text-primary-gold transition-colors">
                <Phone size={16} className="text-primary-gold shrink-0" />
                <span className="font-sans text-sm text-[#7A7A7A]">+44 123 456 7890</span>
              </a>
              <a href="mailto:info@harincurryhouse.co.uk" className="flex items-center gap-4 hover:text-primary-gold transition-colors">
                <Mail size={16} className="text-primary-gold shrink-0" />
                <span className="font-sans text-sm text-[#7A7A7A]">info@harincurryhouse.co.uk</span>
              </a>
              <div className="flex items-start gap-4">
                <Clock size={16} className="text-primary-gold mt-1 shrink-0" />
                <span className="font-sans text-sm text-[#7A7A7A]">
                  Mon-Fri: 9am - 10pm<br />Sat-Sun: 10am - 11pm
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h3 className="font-sans text-base font-semibold text-warm-cream relative inline-block mb-5">
              Stay Updated
              <span className="absolute -bottom-2 left-0 w-[30px] h-[2px] bg-primary-gold" />
            </h3>
            <p className="font-sans text-sm text-[#7A7A7A] mb-2">
              Get exclusive offers, festive menus & seasonal specials
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full h-[52px] bg-white/5 border border-primary-gold/20 rounded-xl px-5 text-warm-cream font-sans text-[15px] placeholder:text-[#6A6A6A] focus:border-primary-gold focus:outline-none focus:ring-1 focus:ring-primary-gold/50 transition-all"
                required
              />
              <button
                type="submit"
                className="w-full h-[52px] bg-gold-gradient text-secondary-navy font-sans text-base font-semibold rounded-xl shadow-gold-glow hover:scale-[1.02] hover:brightness-110 active:scale-98 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Subscribe →
              </button>
            </form>
            <p className="font-sans text-xs text-[#6A6A6A] mt-2">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-6 mt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-sans text-[13px] text-[#6A6A6A]">
            © {new Date().getFullYear()} Harin Curry House. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="font-sans text-[13px] text-[#6A6A6A] hover:text-primary-gold transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#6A6A6A]">•</span>
            <Link to="/terms" className="font-sans text-[13px] text-[#6A6A6A] hover:text-primary-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
