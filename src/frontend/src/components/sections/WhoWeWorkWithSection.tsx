import { Users, TrendingUp, Zap, Target } from 'lucide-react';

const FEATURES = [
  { icon: Target, text: 'Predictable client acquisition' },
  { icon: Zap, text: 'Streamlined operations' },
  { icon: TrendingUp, text: 'Automated workflows' },
  { icon: Users, text: 'Systems that support scale' }
];

const INDUSTRIES = [
  'Consulting',
  'Agencies',
  'Coaches',
  'SaaS',
  'Service businesses',
  'E-commerce operators'
];

export function WhoWeWorkWithSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Who We Work With
            </h2>
            <p className="text-xl text-muted-foreground">
              High-performance founders who need:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            {FEATURES.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 p-6 rounded-lg bg-card border border-border/50">
                <div className="p-2 rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-lg font-medium pt-1">{feature.text}</p>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <p className="text-lg text-muted-foreground mb-6">Industries include:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {INDUSTRIES.map((industry, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
