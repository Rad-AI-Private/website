'use client'

import { Card, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import AuroraBackground from "../components/AuroraBackground"
import { useState, createContext, useContext } from "react"

// Context for AI Toggle State
const AIToggleContext = createContext<{
  isAIEnabled: boolean
  setIsAIEnabled: (value: boolean) => void
}>({
  isAIEnabled: false,
  setIsAIEnabled: () => {},
})

function useAIToggle() {
  return useContext(AIToggleContext)
}

// AI Toggle Component
function AIToggleDemo() {
  const { isAIEnabled, setIsAIEnabled } = useAIToggle()
  
  return (
    <div className="flex items-center gap-2">
      <Switch
        id="ai-toggle"
        checked={isAIEnabled}
        onCheckedChange={setIsAIEnabled}
        className="data-[state=checked]:bg-primary"
      />
    </div>
  )
}

// AI Demo Image Component
function AIDemoImage() {
  const { isAIEnabled } = useAIToggle()
  
  return (
    <div className="absolute inset-0">
      <Image
        src={isAIEnabled ? "/images/2.png" : "/images/1.png"}
        alt={isAIEnabled ? "AI-processed mammogram with lesion highlights" : "Original mammogram"}
        fill
        className="object-contain"
        sizes="(max-width: 768px) 100vw, 50vw"
        priority
      />
    </div>
  )
}

export default function MammoQPage() {
  const [isAIEnabled, setIsAIEnabled] = useState(false)
  
  return (
    <AIToggleContext.Provider value={{ isAIEnabled, setIsAIEnabled }}>
      <>
      {/* Hero Section */}
      <AuroraBackground className="text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="MammoQ: AI for Breast Cancer Screening"
            className="text-5xl md:text-6xl font-bold mb-6 display-1 text-balance"
          />
          <AnimatedText
            text="Empowering radiologists with an intelligent AI copilot for mammography, enhancing diagnostic accuracy and streamlining workflows for early breast cancer detection."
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
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-8">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">From Mammogram to Insight, Instantly</h2>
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
            
            {/* Interactive Demo */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-full max-w-lg">
                <div className="bg-card/50 border border-border/50 rounded-lg p-6 backdrop-blur-sm shadow-lg">
                  {/* Toggle Switch */}
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <Label htmlFor="ai-toggle" className={`text-sm font-medium transition-colors ${!isAIEnabled ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
                      Original
                    </Label>
                    <AIToggleDemo />
                    <Label htmlFor="ai-toggle" className={`text-sm font-medium transition-colors ${isAIEnabled ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
                      AI Analysis
                    </Label>
                  </div>
                  
                  {/* Image Container */}
                  <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-black border border-border/50">
                    <AIDemoImage />
                  </div>
                  
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Toggle to see AI-detected lesion highlights
                  </p>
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Enhance Diagnostic Confidence & Efficiency</h2>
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
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Seamless Integration into Your Workflow</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MammoQ is designed for easy adoption, integrating directly with your existing PACS and reporting systems.
            </p>
          </div>
          
          {/* Coming Soon Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/20 border-2 border-primary/30 backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_70%)]"></div>
            <div className="relative z-10 py-20 md:py-28 px-8 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/20 mb-8 animate-pulse">
                <Workflow className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
                Coming Soon
              </h3>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8">
                MammoQ is currently in development. We're working hard to bring you this revolutionary AI-powered breast cancer screening solution.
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
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white display-1 text-balance">Transform Your Breast Cancer Screening Program</h2>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 text-white/90 text-balance">
              Discover how MammoQ can help you improve accuracy, efficiency, and patient outcomes.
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
                Download Brochure
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      </>
    </AIToggleContext.Provider>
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
