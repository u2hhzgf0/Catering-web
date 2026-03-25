import { useEffect } from 'react';
import { ContactHero } from '../components/contact/ContactHero';
import { ContactFormSection } from '../components/contact/ContactFormSection';
import { ContactMap } from '../components/contact/ContactMap';
import { ContactFAQ } from '../components/contact/ContactFAQ';
import { ContactCTA } from '../components/contact/ContactCTA';

export function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-rich-black">
      <ContactHero />
      <ContactFormSection />
      <ContactMap />
      <ContactFAQ />
      <ContactCTA />
    </main>
  );
}
