import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { usePricingCurrency, type Currency } from '../../hooks/usePricingCurrency';
import { useApplyModal } from '../../hooks/useApplyModal';
import { getPlanPrice } from '../../lib/pricing';
import { PLAN_LINKS } from '../../lib/applyLinks';
import { CheckCircle2 } from 'lucide-react';

const CURRENCIES: Currency[] = ['USD', 'EUR', 'GBP', 'CHF', 'AUD', 'CAD', 'SGD', 'NZD', 'AED', 'SAR', 'INR'];

const PLANS = [
  {
    id: 'foundation' as const,
    name: 'Foundation System',
    features: [
      'Core acquisition system',
      'Basic funnel setup',
      'CRM configuration',
      'Email automation',
      '30-day implementation'
    ]
  },
  {
    id: 'acceleration' as const,
    name: 'Acceleration System',
    features: [
      'Full acquisition engine',
      'Advanced funnel architecture',
      'Multi-channel outbound',
      'AI-powered automation',
      'Operations dashboard',
      '60-day implementation'
    ],
    popular: true
  },
  {
    id: 'enterprise' as const,
    name: 'Enterprise System',
    features: [
      'Complete growth infrastructure',
      'Custom system design',
      'Full automation suite',
      'Dedicated support',
      'Ongoing optimization',
      '90-day implementation'
    ]
  }
];

export function PricingSection() {
  const { currency, setCurrency } = usePricingCurrency();
  const { openModal } = useApplyModal();

  const handleApplyClick = (planId: 'foundation' | 'acceleration' | 'enterprise', planName: string) => {
    openModal({
      plan: planName,
      currency,
      source: 'pricing',
      externalUrl: PLAN_LINKS[planId]
    });
  };

  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Pricing
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose the system that fits your growth stage
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-xs">
              <Select value={currency} onValueChange={(value) => setCurrency(value as Currency)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((curr) => (
                    <SelectItem key={curr} value={curr}>
                      {curr}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`relative p-8 rounded-xl border ${
                  plan.popular 
                    ? 'border-primary bg-primary/5 shadow-lg' 
                    : 'border-border/50 bg-card'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="text-4xl font-bold text-primary">
                      {getPlanPrice(plan.id, currency)}
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => handleApplyClick(plan.id, plan.name)}
                  >
                    Apply now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
