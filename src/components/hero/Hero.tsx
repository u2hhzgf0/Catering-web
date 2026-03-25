import { HeroBackground } from './HeroBackground';
import { HeroContent } from './HeroContent';
import { HeroImage } from './HeroImage';
import { ScrollIndicator } from './ScrollIndicator';
import { SocialLinks } from './SocialLinks';
import { OccasionBadge } from './OccasionBadge';

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-rich-black">
      {/* Layer 1 & 2: Background & Particles */}
      <HeroBackground />

      {/* Layer 5: Overlays */}
      <SocialLinks />
      <OccasionBadge />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between h-full pt-20 pb-10">
        {/* Layer 4: Content */}
        <HeroContent />

        {/* Layer 3: Image */}
        <HeroImage />
      </div>

      {/* Layer 5: Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
}
