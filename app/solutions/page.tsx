'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "@/components/ui/animated-text";
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid";
import Link from "next/link";
import { ArrowRight } from 'lucide-react';

const solutions = [
  {
    name: "MammoQ",
    description: "Breast Cancer Detection",
    href: "/mammoq",
  },
  {
    name: "MedAxis",
    description: "Musculoskeletal Measurement",
    href: "/medaxis",
  },
  {
    name: "AtrofiQ",
    description: "Cognitive Decline Detection",
    href: "/atrofiq",
  },
];

export default function SolutionsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 section">
      <div className="text-center mb-12">
        <AnimatedText
          text="Our Solutions"
          className="text-4xl md:text-5xl font-bold text-foreground mb-4 display-2 text-balance"
        />
        <AnimatedText
          text="Purpose-built AI modules for high-impact radiology workflows."
          className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance"
          animation={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        />
      </div>

      <BentoGrid className="grid-cols-1 md:grid-cols-3 gap-8">
        {solutions.map((solution, index) => (
          <BentoCard key={index} className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 flex flex-col p-6 rounded-lg elevated-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">{solution.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{solution.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
              <Button asChild variant="link" className="p-0 h-auto">
                <Link href={solution.href} className="flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </BentoCard>
        ))}
      </BentoGrid>
    </div>
  );
}
