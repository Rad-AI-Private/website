'use client'

import { Card, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MammoQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="MammoQ: AI for Breast Cancer Screening"
            className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
          />
          <AnimatedText
            text="Empowering radiologists with an intelligent AI copilot for mammography, enhancing diagnostic accuracy and streamlining workflows for early breast cancer detection."
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            animation={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          />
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
          <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard icon={<Zap className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Automated BI-RADS Scoring" description="Instantly classifies mammograms using the BI-RADS framework, improving consistency and reducing turnaround time." />
            <FeatureCard icon={<Eye className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Lesion Detection & Localization" description="Highlights suspicious lesions, including masses and calcifications, with high sensitivity to aid in visual assessment." />
            <FeatureCard icon={<Shield className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Breast Density Assessment" description="Automatically determines breast density, a key factor in risk assessment and supplemental screening decisions." />
          </BentoGrid>
        </div>
      </section>

      {/* Analysis Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-8">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">From Mammogram to Insight, Instantly</h2>
              <p className="text-lg text-muted-foreground mb-8">
                MammoQ processes mammograms to deliver a comprehensive suite of AI-driven insights. The intuitive interface presents critical data points and visual overlays, enabling radiologists to assess breast health with unparalleled speed and confidence.
              </p>
              <Tabs defaultValue="birads" className="w-full mb-8">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="birads">BI-RADS & Lesion Detection</TabsTrigger>
                  <TabsTrigger value="density">Density & Risk</TabsTrigger>
                </TabsList>
                <TabsContent value="birads" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Automated BI-RADS score</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Suspicious lesion overlays</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Mass & calcification detection</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Case triage & prioritization</span></li>
                  </ul>
                </TabsContent>
                <TabsContent value="density" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Automated breast density (ACR)</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Volumetric density assessment</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Short-term risk prediction</span></li>
                  </ul>
                </TabsContent>
              </Tabs>
              <Button size="lg">Request a Demo</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Enhance Diagnostic Confidence & Efficiency</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MammoQ acts as a second pair of eyes, helping to reduce missed cancers and improve the overall performance of your radiology team.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-3 gap-8">
            <BenefitItem icon={<TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Improved Accuracy" description="Achieve higher sensitivity and specificity, reducing false positives and negatives." />
            <BenefitItem icon={<Zap className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Faster Workflow" description="Significantly decrease reading time per case, allowing for higher throughput." />
            <BenefitItem icon={<Shield className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Early Detection" description="Identify subtle, early-stage cancers that may be missed by the human eye." />
          </BentoGrid>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Seamless Integration into Your Workflow</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MammoQ is designed for easy adoption, integrating directly with your existing PACS and reporting systems.
            </p>
          </div>
          <BentoCard className="relative bg-card/50 border-border/50 backdrop-blur-sm p-8 rounded-lg">
            <Workflow className="w-full h-auto text-primary/10" />
            <div className="absolute inset-0 flex flex-col justify-around text-center">
                <p className="text-muted-foreground font-semibold text-lg">1. Image Acquisition</p>
                <p className="text-muted-foreground font-semibold text-lg">2. AI Analysis in Cloud</p>
                <p className="text-muted-foreground font-semibold text-lg">3. Results in PACS</p>
            </div>
          </BentoCard>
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

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80 p-8 rounded-lg">
    {icon}
    <CardTitle className="text-xl font-bold mb-4">{title}</CardTitle>
    <p className="text-muted-foreground">{description}</p>
  </BentoCard>
)

const BenefitItem = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80 p-8 rounded-lg">
      {icon}
      <h4 className="font-semibold text-xl mb-1">{title}</h4>
      <p className="text-muted-foreground">{description}</p>
    </BentoCard>
)
