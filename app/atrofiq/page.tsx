'use client'

import { Card, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow, Brain, Activity, BarChart } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import AuroraBackground from "../components/AuroraBackground"

export default function AtrofiQPage() {
  return (
    <>
      {/* Hero Section */}
      <AuroraBackground className="text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="AtrofiQ: AI-Powered Brain Volumetrics"
            className="text-5xl md:text-6xl font-bold mb-6 display-1 text-balance"
          />
          <AnimatedText
            text="Automated, accurate, and reproducible brain structure analysis from MRI scans. AtrofiQ provides objective data for neurological assessment and research."
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance"
            animation={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          />
        </div>
      </AuroraBackground>

      {/* Key Features Section */}
      <section className="section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Key Features</h2>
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
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-8">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">From Scan to Insight, Instantly</h2>
              <p className="text-lg text-muted-foreground mb-8">
                AtrofiQ processes T1-weighted MRI scans to deliver automated brain volume analysis, cortical thickness mapping, and normative database comparisons. AI-generated reports present critical data points with percentile-based summaries, enabling clinicians to assess neurological conditions with precision and confidence.
              </p>
              <Tabs defaultValue="protocols" className="w-full mb-8">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="protocols">Disease-Specific Protocols</TabsTrigger>
                  <TabsTrigger value="tracking">Longitudinal Tracking</TabsTrigger>
                </TabsList>
                <TabsContent value="protocols" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Dementia & Alzheimer's</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Traumatic Brain Injury (TBI)</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Multiple Sclerosis (MS)</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Epilepsy</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>MCI</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Neuropsychiatric Conditions</strong></span></li>
                  </ul>
                </TabsContent>
                <TabsContent value="tracking" className="mt-6">
                  <ul className="grid grid-cols-1 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Track brain volume changes across <strong>multiple time points</strong></span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Quantify <strong>rate of atrophy</strong> per structure</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Visual <strong>change maps</strong> to communicate progression</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span>Early detection of deviation from <strong>normal aging trajectories</strong></span></li>
                  </ul>
                </TabsContent>
              </Tabs>
              <Button size="lg">Request a Demo</Button>
            </div>
            
            {/* Brain MRI Image */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-lg">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-card via-card/95 to-card/90 border border-border/50 shadow-elevated p-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none"></div>
                  <Image
                    src="/images/brain-mri.png"
                    alt="Brain MRI scan - sagittal view showing detailed brain structures"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={false}
                  />
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-tr-full blur-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Enhance Neurological Assessment</h2>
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
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Fully Automated & Integrated</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              AtrofiQ processes MRI scans automatically and delivers results directly to your PACS.
            </p>
          </div>
          
          {/* Coming Soon Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/20 border-2 border-primary/30 backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_70%)]"></div>
            <div className="relative z-10 py-20 md:py-28 px-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/20 mb-8 animate-pulse">
                <Brain className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
                Coming Soon
              </h3>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8">
                AtrofiQ is currently in development. We're working hard to bring you this revolutionary AI-powered brain volumetrics solution for precise neurological assessment.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" variant="default" asChild>
                  <a href="/demo">Request Early Access</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="/about">Contact Us</a>
                </Button>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent"></div>
        
        {/* Animated Orbs */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        ></motion.div>
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        ></motion.div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white display-1 text-balance">Advance Your Neurological Practice</h2>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 text-white/90 text-balance">
              Discover how AtrofiQ can bring objective, quantitative insights to your neurological assessments.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
              <Button 
                size="xl" 
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold px-8 py-6 text-lg"
                asChild
              >
                <a href="/demo">Request a Demo</a>
              </Button>
              <Button 
                size="xl" 
                variant="outline"
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white hover:shadow-lg hover:scale-105 transition-all duration-300 backdrop-blur-sm font-semibold px-8 py-6 text-lg"
              >
                View Sample Report
              </Button>
            </div>
          </motion.div>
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
