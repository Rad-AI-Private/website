"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow, Bone } from "lucide-react"

export default function MedAxisPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            MedAxis: Automated MSK Alignment Analysis
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Precision orthopedic planning with AI-driven, whole-limb alignment analysis. MedAxis delivers accurate, reproducible measurements in seconds.
          </p>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Key Features</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MedAxis provides automated, precise measurements for critical orthopedic parameters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Bone className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Whole-Limb Alignment</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Automatically calculates key angles and measurements for comprehensive lower-limb alignment assessment.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Instantaneous Results</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Reduces measurement time from minutes to seconds, freeing up valuable radiologist and surgeon time.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Shield className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">High Reproducibility</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  AI-driven consistency eliminates inter-observer variability, providing a reliable standard for surgical planning.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Streamline Pre-operative Planning</h2>
              <p className="text-lg text-muted-foreground mb-8">
                MedAxis provides surgeons with the accurate, reliable data they need to make confident pre-operative decisions and improve surgical outcomes.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Improved Surgical Accuracy</h4>
                    <p className="text-muted-foreground">
                      Enhance pre-operative planning with precise, automated measurements for better outcomes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Reduced OR Time</h4>
                    <p className="text-muted-foreground">
                      Minimize time spent on intra-operative measurements with reliable pre-operative data.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Workflow className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Standardized Workflow</h4>
                    <p className="text-muted-foreground">
                      Create a consistent, efficient workflow from imaging to surgical planning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              {/* Placeholder for an image or diagram */}
              <div className="bg-card/50 border-border/50 rounded-lg p-8 aspect-square flex items-center justify-center">
                <p className="text-muted-foreground">[Illustrative Image: MedAxis Alignment Analysis]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Integrated into Your Surgical Workflow</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MedAxis delivers results directly into your PACS or pre-operative planning software.
            </p>
          </div>
          <div className="relative">
            {/* Replace with a real workflow diagram */}
            <Workflow className="w-full h-auto text-primary/10" />
            <div className="absolute inset-0 flex flex-col justify-around text-center">
                <p className="text-muted-foreground font-semibold">1. Full-Limb X-Ray</p>
                <p className="text-muted-foreground font-semibold">2. AI-Powered Analysis</p>
                <p className="text-muted-foreground font-semibold">3. Measurements in Planner</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Bring Precision to Your Orthopedic Practice</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Discover how MedAxis can streamline your pre-operative planning and improve surgical accuracy.
          </p>
          <div className="flex justify-center gap-6">
            <Button size="xl" variant="secondary" asChild>
              <a href="/demo">Request a Demo</a>
            </Button>
            <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
