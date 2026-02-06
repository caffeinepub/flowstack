import { Button } from '../ui/button';
import { useApplyModal } from '../../hooks/useApplyModal';
import { usePricingCurrency } from '../../hooks/usePricingCurrency';
import { CheckCircle2 } from 'lucide-react';

const SERVICES = [
  'Acquisition systems',
  'Funnel architecture',
  'Automated qualification workflows',
  'CRM and sales pipelines',
  'Omni-channel outbound engines',
  'AI-powered support automation',
  'Operations dashboards',
  'End-to-end growth systems'
];

export function ServicesSection() {
  const { openModal } = useApplyModal();
  const { currency } = usePricingCurrency();

  const handleApplyClick = () => {
    openModal({
      currency,
      source: 'services'
    });
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              What We Do
            </h2>
            <p className="text-xl text-muted-foreground">
              DoSphere builds:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-left">
            {SERVICES.map((service, index) => (
              <div key={index} className="flex items-center gap-3 p-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                <p className="text-lg">{service}</p>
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
