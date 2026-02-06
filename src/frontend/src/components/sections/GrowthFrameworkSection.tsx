import { Lightbulb, Rocket, Cog } from 'lucide-react';

const PILLARS = [
  {
    icon: Lightbulb,
    title: 'Clarify',
    description: 'Clarify your offer and customer path'
  },
  {
    icon: Rocket,
    title: 'Build',
    description: 'Build scalable acquisition and qualification'
  },
  {
    icon: Cog,
    title: 'Automate',
    description: 'Automate operations and delivery'
  }
];

export function GrowthFrameworkSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Growth Framework
            </h2>
            <p className="text-xl text-muted-foreground">
              Our growth systems are built around a 3-pillar framework:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PILLARS.map((pillar, index) => (
              <div 
                key={index}
                className="relative p-8 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <pillar.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="pt-8 space-y-3">
                  <h3 className="text-2xl font-bold">{pillar.title}</h3>
                  <p className="text-muted-foreground">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
