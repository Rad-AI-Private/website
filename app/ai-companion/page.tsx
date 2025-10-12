"use client"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"

export default function AICompanionPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Precision at Scale.<br />Intelligence in Every Image.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            AI copilot for radiology. Faster diagnoses. Fewer errors. Better care.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg">Explore Solutions</Button>
            <Button size="lg" variant="outline">Request Demo</Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Why AI in Radiology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary mb-2">30–50%</CardTitle>
                <CardDescription className="text-lg font-semibold">faster reporting</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Real-time workflow automation and case prioritization.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary mb-2">20–25%</CardTitle>
                <CardDescription className="text-lg font-semibold">fewer diagnostic errors</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">AI second reads that catch what humans miss.</p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-4xl font-bold text-primary mb-2">Reduced</CardTitle>
                <CardDescription className="text-lg font-semibold">radiologist burnout</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Automate the repetitive. Focus on what matters.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">One Platform. Every Modality. No Disruption.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                RadAI integrates directly into your existing PACS infrastructure — no workflow changes, no new software to learn, no data migration required. Just enhanced diagnostic capabilities across all imaging modalities.
              </p>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" /> Native PACS integration via DICOM/HL7</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" /> Cloud or on-premise deployment</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" /> Secondary capture support</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" /> Multi-modality processing</li>
                <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" /> Structured reporting output</li>
              </ul>
            </div>
            <div className="bg-muted/30 p-8 rounded-lg flex items-center justify-center text-center text-muted-foreground aspect-video">
              {/* Placeholder for diagram */}
              <div className="text-center p-4 border-2 border-dashed rounded-lg">
                <p className="font-semibold mb-2">Integration Flow Diagram</p>
                <p className="text-sm">(Modality → DICOM → PACS ↔ RadAI Platform)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Purpose-built AI modules for high-impact radiology workflows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>MammoX</CardTitle>
                <CardDescription>Breast Cancer Detection</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">Automated BI-RADS scoring and structured reporting for screening mammography.</p>
                <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                  <li>• 95% sensitivity</li>
                  <li>• 50% faster workflow</li>
                  <li>• PACS-ready integration</li>
                </ul>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="link" className="p-0">Learn More <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>MedAxis</CardTitle>
                <CardDescription>Musculoskeletal Measurement</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">Automated whole-limb alignment analysis for orthopedic surgical planning.</p>
                <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                  <li>• {"<5 second processing"}</li>
                  <li>• {"<1.5° measurement error"}</li>
                  <li>• Eliminates manual calculation</li>
                </ul>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="link" className="p-0">Learn More <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>AtrofIQ</CardTitle>
                <CardDescription>Cognitive Decline Detection</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">Advanced brain MRI volumetry for early detection of neurodegeneration.</p>
                <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                  <li>• {"<5 minute analysis"}</li>
                  <li>• Protocol-agnostic</li>
                  <li>• Quantitative biomarkers</li>
                </ul>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="link" className="p-0">Learn More <ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12">Built in India, for the world.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-center">
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <p className="text-lg font-semibold">Clinical Partner</p>
                <Image src="/images/max.png" alt="Max Healthcare" width={200} height={80} className="object-contain" />
            </div>
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <p className="text-lg font-semibold">Technical Partner</p>
                <Image src="/images/IIT.jpeg" alt="IIT Bombay" width={120} height={80} className="object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Work with Us</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Partner with RadAI to deploy next-generation diagnostic AI.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="xl" variant="secondary">Request Demo</Button>
            <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">Contact Team</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-background border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">RadAI © 2025 | Made in India</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Button variant="link" asChild><a href="/about">About</a></Button>
            <Button variant="link" asChild><a href="/privacy">Privacy</a></Button>
            <Button variant="link" asChild><a href="/contact">Contact</a></Button>
          </div>
        </div>
      </footer>
    </>
  )
}
