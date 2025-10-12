"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow, Brain, FileText, BarChart, Activity } from "lucide-react"

export default function AtrofiQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            AtrofiQ: AI-Powered Brain Volumetrics
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Automated, accurate, and reproducible brain structure analysis from MRI scans. AtrofiQ provides objective data for neurological assessment and research.
          </p>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Key Features</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              AtrofiQ delivers precise, automated quantification of brain structures and abnormalities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Brain className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Comprehensive Brain Segmentation</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Accurately segments and quantifies volumes of 130+ brain regions, including lobes, grey matter, and white matter.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Activity className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Lesion Detection & Analysis</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Automated detection, quantification, and longitudinal tracking of white matter lesions and T1 hypointensities.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <BarChart className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Normative Data Comparison</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Compare patient results against a large, age- and sex-matched normative database for clinical context.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Reports Section */}
      <section className="py-20 lg:py-32 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Objective, Actionable Reports</h2>
              <p className="text-lg text-muted-foreground mb-8">
                AtrofiQ generates clear, intuitive reports that provide objective data for diagnosis, monitoring, and treatment planning for neurological conditions.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Disease-Specific Protocols</h4>
                    <p className="text-muted-foreground">
                      Specialized reports for Dementia, Multiple Sclerosis (MS), Traumatic Brain Injury (TBI), and Epilepsy.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Longitudinal Tracking</h4>
                    <p className="text-muted-foreground">
                      Monitor changes in brain volume and lesion load over time to assess disease progression and treatment efficacy.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Visual & Quantitative Data</h4>
                    <p className="text-muted-foreground">
                      Combine easy-to-read graphs, charts, and volumetric data for a comprehensive overview.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              {/* Placeholder for an image or diagram */}
              <div className="bg-card/50 border-border/50 rounded-lg p-8 aspect-square flex items-center justify-center">
                <p className="text-muted-foreground">[Illustrative Image: AtrofiQ Report]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Fully Automated & Integrated</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              AtrofiQ processes MRI scans automatically and delivers results directly to your PACS.
            </p>
          </div>
          <div className="relative">
            {/* Replace with a real workflow diagram */}
            <Workflow className="w-full h-auto text-primary/10" />
            <div className="absolute inset-0 flex flex-col justify-around text-center">
                <p className="text-muted-foreground font-semibold">1. MRI Scan Acquisition</p>
                <p className="text-muted-foreground font-semibold">2. Secure Cloud Processing</p>
                <p className="text-muted-foreground font-semibold">3. Report in PACS/Viewer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Advance Your Neurological Practice</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Discover how AtrofiQ can bring objective, quantitative insights to your neurological assessments.
          </p>
          <div className="flex justify-center gap-6">
            <Button size="xl" variant="secondary" asChild>
              <a href="/demo">Request a Demo</a>
            </Button>
            <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              View Sample Report
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
