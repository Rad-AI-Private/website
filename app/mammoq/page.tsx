"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow, FileText } from "lucide-react"

export default function MammoQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            MammoQ: AI for Breast Cancer Screening
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering radiologists with an intelligent AI copilot for mammography, enhancing diagnostic accuracy and streamlining workflows for early breast cancer detection.
          </p>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Key Features</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MammoQ provides a comprehensive suite of AI-powered tools to elevate your breast cancer screening program.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Automated BI-RADS Scoring</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Instantaneously classifies mammograms using the BI-RADS framework, improving consistency and reducing turnaround time.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Eye className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Lesion Detection & Localization</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Highlights suspicious lesions, including masses and calcifications, with high sensitivity to aid in visual assessment.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Shield className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Breast Density Assessment</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Automatically determines breast density, a key factor in risk assessment and supplemental screening decisions.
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
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">Enhance Diagnostic Confidence & Efficiency</h2>
              <p className="text-lg text-muted-foreground mb-8">
                MammoQ acts as a second pair of eyes, helping to reduce missed cancers and improve the overall performance of your radiology team.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Improved Accuracy</h4>
                    <p className="text-muted-foreground">
                      Achieve higher sensitivity and specificity, reducing false positives and negatives.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Faster Workflow</h4>
                    <p className="text-muted-foreground">
                      Significantly decrease reading time per case, allowing for higher throughput.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-1">Standardized Reporting</h4>
                    <p className="text-muted-foreground">
                      Generate consistent, structured reports that improve communication and data analysis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              {/* Placeholder for an image or diagram */}
              <div className="bg-card/50 border-border/50 rounded-lg p-8 aspect-square flex items-center justify-center">
                <p className="text-muted-foreground">[Illustrative Image: MammoQ Interface]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Seamless Integration into Your Workflow</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MammoQ is designed for easy adoption, integrating directly with your existing PACS and reporting systems.
            </p>
          </div>
          <div className="relative">
            {/* Replace with a real workflow diagram */}
            <Workflow className="w-full h-auto text-primary/10" />
            <div className="absolute inset-0 flex flex-col justify-around text-center">
                <p className="text-muted-foreground font-semibold">1. Image Acquisition</p>
                <p className="text-muted-foreground font-semibold">2. AI Analysis in Cloud</p>
                <p className="text-muted-foreground font-semibold">3. Results in PACS</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Transform Your Breast Cancer Screening Program</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Discover how MammoQ can help you improve accuracy, efficiency, and patient outcomes.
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
