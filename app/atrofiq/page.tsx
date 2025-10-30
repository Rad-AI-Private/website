'use client'

import { Card, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow, Brain, Activity, BarChart } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AtrofiQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="AtrofiQ: AI-Powered Brain Volumetrics"
            className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
          />
          <AnimatedText
            text="Automated, accurate, and reproducible brain structure analysis from MRI scans. AtrofiQ provides objective data for neurological assessment and research."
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
              AtrofiQ delivers precise, automated quantification of brain structures and abnormalities.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard icon={<Brain className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Comprehensive Brain Segmentation" description="Accurately segments and quantifies volumes of 130+ brain regions, including lobes, grey matter, and white matter." />
            <FeatureCard icon={<Activity className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Lesion Detection & Analysis" description="Automated detection, quantification, and longitudinal tracking of white matter lesions and T1 hypointensities." />
            <FeatureCard icon={<BarChart className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Normative Data Comparison" description="Compare patient results against a large, age- and sex-matched normative database for clinical context." />
          </BentoGrid>
        </div>
      </section>

      {/* Analysis Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-8">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">From Scan to Insight, Instantly</h2>
              <p className="text-lg text-muted-foreground mb-8">
                AtrofiQ processes MRI scans to deliver a comprehensive suite of volumetric measurements. The intuitive report presents critical data points and normative comparisons, enabling clinicians to assess neurological conditions with speed and confidence.
              </p>
              <Tabs defaultValue="protocols" className="w-full mb-8">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="protocols">Disease-Specific Protocols</TabsTrigger>
                  <TabsTrigger value="tracking">Longitudinal Tracking</TabsTrigger>
                </TabsList>
                <TabsContent value="protocols" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Dementia & Alzheimer's</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Multiple Sclerosis (MS)</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Traumatic Brain Injury (TBI)</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Epilepsy</strong></span></li>
                  </ul>
                </TabsContent>
                <TabsContent value="tracking" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Monitor changes in <strong>brain volume</strong> over time</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Track <strong>lesion load</strong> progression</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Assess <strong>treatment efficacy</strong> with quantitative data</span></li>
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Enhance Neurological Assessment</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              AtrofiQ empowers clinicians with objective data to make more informed decisions.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-3 gap-8">
            <BenefitItem icon={<TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Improved Diagnostic Confidence" description="Objective volumetric data aids in the early and accurate diagnosis of neurological disorders." />
            <BenefitItem icon={<Zap className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Efficient Workflow" description="Automated analysis saves valuable time for neuroradiologists and referring physicians." />
            <BenefitItem icon={<Eye className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Personalized Patient Care" description="Tailor treatment strategies based on quantitative changes in brain structure and lesion load." />
          </BentoGrid>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Fully Automated & Integrated</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              AtrofiQ processes MRI scans automatically and delivers results directly to your PACS.
            </p>
          </div>
          <BentoCard className="relative bg-card/50 border-border/50 backdrop-blur-sm p-8 rounded-lg">
            <Workflow className="w-full h-auto text-primary/10" />
            <div className="absolute inset-0 flex flex-col justify-around text-center">
                <p className="text-muted-foreground font-semibold text-lg">1. MRI Scan Acquisition</p>
                <p className="text-muted-foreground font-semibold text-lg">2. Secure Cloud Processing</p>
                <p className="text-muted-foreground font-semibold text-lg">3. Report in PACS/Viewer</p>
            </div>
          </BentoCard>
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
