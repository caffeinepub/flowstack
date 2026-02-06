import { Button } from '../ui/button';
import { useApplyModal } from '../../hooks/useApplyModal';
import { usePricingCurrency } from '../../hooks/usePricingCurrency';

const STEPS = [
  {
    number: '01',
    title: 'Apply for a strategy session',
    description: 'Tell us about your business and growth challenges'
  },
  {
    number: '02',
    title: 'We map your growth system',
    description: 'We analyze your current state and design your custom system'
  },
  {
    number: '03',
    title: 'We install the exact systems',
    description: 'Your business needs to scale with confidence'
  }
];

export function HowItWorksSection() {
  const { openModal } = useApplyModal();
  const { currency } = usePricingCurrency();

  const handleApplyClick = () => {
    openModal({
      currency,
      source: 'how-it-works'
    });
  };

  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              How It Works
            </h2>
          </div>

          <div className="space-y-8">
            {STEPS.map((step, index) => (
              <div 
                key={index}
                className="flex flex-col md:flex-row items-start gap-6 p-8 rounded-xl bg-card border border-border/50 text-left"
              >
                <div className="text-5xl font-bold text-primary/20 flex-shrink-0">
                  {step.number}
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="text-lg text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <Button size="lg" onClick={handleApplyClick} className="text-lg px-8">
              Apply for a Strategy Session
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
