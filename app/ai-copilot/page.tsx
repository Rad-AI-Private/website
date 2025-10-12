
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Brain, Heart, Bone, Zap } from "lucide-react";

export default function AICopilotPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
              See Beyond with <span className="text-accent">AI</span>.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto leading-relaxed">
              India’s first holistic AI Copilot for Radiology — built to enhance diagnostic accuracy, accelerate workflow, and improve patient care across all imaging modalities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                Explore Solutions
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Get Early Access
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Powering the Future of Radiology</h2>
            <p className="text-lg text-muted-foreground mb-8">
              RadAI is building an intelligent copilot that works alongside radiologists — designed for India’s clinical realities and patient diversity.
            </p>
            <p className="text-md text-muted-foreground">Developed in collaboration with Max Healthcare, IIT Bombay, and leading hospitals.</p>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Accuracy that Matters</h3>
              <p className="text-muted-foreground">Trained on diverse Indian patient data for robust clinical performance.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Faster Workflows</h3>
              <p className="text-muted-foreground">Seamless integration with PACS for real-time AI insights.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Better Care</h3>
              <p className="text-muted-foreground">Helping radiologists focus on what truly matters — patients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl mb-2">🩷 MammoQ</CardTitle>
                <CardDescription className="text-accent font-semibold text-lg">
                  Early Breast Cancer Detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  AI-driven BIRADS scoring, risk assessment, and structured reporting.
                </p>
                <p className="text-sm text-muted-foreground mb-4">95%+ sensitivity | 50% faster workflow</p>
                <Button variant="link" className="p-0">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl mb-2">🦵 MedAXis</CardTitle>
                <CardDescription className="text-accent font-semibold text-lg">
                  Automated MSK Measurement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Whole-limb alignment analysis for precision orthopedic planning.
                </p>
                <p className="text-sm text-muted-foreground mb-4">{"<5s processing | <1.5° accuracy"}</p>
                <Button variant="link" className="p-0">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl mb-2">🧩 AtrofiQ</CardTitle>
                <CardDescription className="text-accent font-semibold text-lg">
                  Early Cognitive Decline Detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Brain MRI analysis powered by India-specific normative data.
                </p>
                <p className="text-sm text-muted-foreground mb-4">{"<5 min analysis | Protocol-agnostic"}</p>
                <Button variant="link" className="p-0">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Collaborations & Validation */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold mb-4">Developed and validated with leading hospitals and academic partners.</h2>
          <p className="text-muted-foreground mb-8">Regulatory readiness: CDSCO certification in progress.</p>
          <div className="flex justify-center gap-8 opacity-60">
            <span>Max Healthcare</span> | <span>IIT Bombay</span> | <span>Academic Partners</span>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-accent/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Transform Radiology with AI.</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join our early partners bringing AI into everyday practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
              Request Early Access
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              Contact Team
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-muted-foreground text-sm">
        <p>RadAI © 2025 | Made in India for the world | Privacy Policy</p>
      </footer>
    </>
  );
}
