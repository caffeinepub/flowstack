import { AlertCircle, TrendingDown, Wrench, Link2, Eye, Server } from 'lucide-react';

const PROBLEMS = [
  { icon: TrendingDown, text: 'Unpredictable sales' },
  { icon: AlertCircle, text: 'Broken lead flow' },
  { icon: Wrench, text: 'Manual fulfillment chaos' },
  { icon: Link2, text: 'Disconnected tools and systems' },
  { icon: Eye, text: 'No visibility into performance' },
  { icon: Server, text: 'No scalable infrastructure' }
];

export function WhatWeSolveSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              What We Solve
            </h2>
            <p className="text-xl text-muted-foreground">
              We fix the bottlenecks that keep founders stuck:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROBLEMS.map((problem, index) => (
              <div 
                key={index} 
                className="p-6 rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-colors"
              >
                <problem.icon className="h-8 w-8 text-primary mb-4 mx-auto" />
                <p className="text-lg font-medium">{problem.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
