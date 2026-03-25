import { Link, useLocation } from 'react-router-dom';
import { Home, Utensils, ClipboardList, Phone } from 'lucide-react';
import { cn } from '../lib/utils';

const MOBILE_NAV_LINKS = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Menu', path: '/menu', icon: Utensils },
  { name: 'Quote', path: '/get-quote', icon: ClipboardList },
  { name: 'Call', path: 'tel:+441234567890', icon: Phone, isExternal: true },
];

export function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[999] h-[64px] bg-rich-black/95 backdrop-blur-[20px] border-t border-primary-gold/10 flex items-center justify-around px-2 pb-safe">
      {MOBILE_NAV_LINKS.map((link) => {
        const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
        const Icon = link.icon;

        const content = (
          <div className="flex flex-col items-center justify-center relative w-16 h-full">
            {isActive && (
              <span className="absolute top-1 w-1 h-1 rounded-full bg-primary-gold" />
            )}
            <Icon
              size={22}
              className={cn(
                'mb-1 transition-colors duration-200',
                isActive ? 'text-primary-gold' : 'text-[#6A6A6A]'
              )}
            />
            <span
              className={cn(
                'font-sans text-[10px] transition-colors duration-200',
                isActive ? 'text-primary-gold font-medium' : 'text-[#6A6A6A]'
              )}
            >
              {link.name}
            </span>
          </div>
        );

        if (link.isExternal) {
          return (
            <a key={link.name} href={link.path} className="flex-1 flex justify-center">
              {content}
            </a>
          );
        }

        return (
          <Link key={link.name} to={link.path} className="flex-1 flex justify-center">
            {content}
          </Link>
        );
      })}
    </nav>
  );
}
