import { Button } from '../ui/button';
import { useApplyModal } from '../../hooks/useApplyModal';
import { usePricingCurrency } from '../../hooks/usePricingCurrency';
import { useSectionScroll } from '../../hooks/useSectionScroll';

export function HeroSection() {
  const { openModal } = useApplyModal();
  const { currency } = usePricingCurrency();
  const { scrollToSection } = useSectionScroll();

  const handleApplyClick = () => {
    openModal({
      currency,
      source: 'hero'
    });
  };

  const handleLearnMore = () => {
    scrollToSection('about');
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_2400x1350.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background/95 to-background" />

      {/* Content */}
      <div className="container relative z-10 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Build systems that grow your business{' '}
            <span className="text-primary">without guesswork</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            DoSphere is a growth-systems consultancy helping founders scale with predictable client acquisition, 
            automated operations, and enterprise-grade systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" onClick={handleApplyClick} className="text-lg px-8">
              Apply for a Strategy Session
            </Button>
            <Button size="lg" variant="outline" onClick={handleLearnMore} className="text-lg px-8">
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
