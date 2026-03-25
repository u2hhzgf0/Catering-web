import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { MobileBottomNav } from './MobileBottomNav';
import { Footer } from './Footer';
import { FloatingElements } from './FloatingElements';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-rich-black text-off-white font-sans selection:bg-primary-gold/30 selection:text-warm-cream">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <FloatingElements />
    </div>
  );
}
