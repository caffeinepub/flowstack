import { Button } from '../ui/button';
import { useApplyModal } from '../../hooks/useApplyModal';
import { usePricingCurrency } from '../../hooks/usePricingCurrency';

export function FinalCTASection() {
  const { openModal } = useApplyModal();
  const { currency } = usePricingCurrency();

  const handleApplyClick = () => {
    openModal({
      currency,
      source: 'final-cta'
    });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Ready to build a system that grows with you?
          </h2>
          <Button size="lg" onClick={handleApplyClick} className="text-lg px-8">
            Apply for a Strategy Session
          </Button>
        </div>
      </div>
    </section>
  );
}
