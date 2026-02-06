import { TrendingUp, Clock, CheckCircle2, Users } from 'lucide-react';

const RESULTS = [
  {
    icon: TrendingUp,
    metric: '300%',
    description: 'Increased qualified leads'
  },
  {
    icon: Clock,
    metric: '40-70%',
    description: 'Reduced operational workload'
  },
  {
    icon: CheckCircle2,
    metric: 'Automated',
    description: 'Sales pipelines installed'
  },
  {
    icon: Users,
    metric: 'Improved',
    description: 'Client retention with systemized delivery'
  }
];

export function ResultsSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Results & Proof
            </h2>
            <p className="text-xl text-muted-foreground">
              Real outcomes from our growth systems:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RESULTS.map((result, index) => (
              <div key={index} className="space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <result.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-primary">{result.metric}</div>
                <p className="text-muted-foreground">{result.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
