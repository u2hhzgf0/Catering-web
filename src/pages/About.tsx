import { AboutHero } from '../components/about/AboutHero';
import { AboutBeginning } from '../components/about/AboutBeginning';
import { AboutJourney } from '../components/about/AboutJourney';
import { AboutValues } from '../components/about/AboutValues';
import { AboutTeam } from '../components/about/AboutTeam';
import { AboutGallery } from '../components/about/AboutGallery';
import { AboutTrust } from '../components/about/AboutTrust';
import { AboutStats } from '../components/about/AboutStats';
import { AboutCTA } from '../components/about/AboutCTA';

export function About() {
  return (
    <div className="bg-[#0F0F0F] text-[#FFF8F0] min-h-screen">
      <AboutHero />
      <AboutBeginning />
      <AboutJourney />
      <AboutValues />
      <AboutTeam />
      <AboutGallery />
      <AboutTrust />
      <AboutStats />
      <AboutCTA />
    </div>
  );
}
