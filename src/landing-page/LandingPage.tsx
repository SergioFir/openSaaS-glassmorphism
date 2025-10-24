import Footer from './components/Footer';
import Hero from './components/Hero';
import FeaturesGlass from './components/FeaturesGlass';
import PricingGlass from './components/PricingGlass';
import { footerNavigation } from './contentSections';

export default function LandingPage() {
  return (
    <div className='bg-background text-foreground'>
      <main className='isolate'>
        <Hero />
        <FeaturesGlass />
        <PricingGlass />
      </main>
      <Footer footerNavigation={footerNavigation} />
    </div>
  );
}

