'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Zap, Shield, Eye, TrendingUp, Workflow, Bone } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import AuroraBackground from "../components/AuroraBackground"

export default function MedAxisPage() {
  return (
    <>
      {/* Hero Section */}
      <AuroraBackground className="text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="MedAxis: Automated MSK Alignment Analysis"
            className="text-5xl md:text-6xl font-bold mb-6 display-1 text-balance"
          />
          <AnimatedText
            text="Precision orthopedic planning with AI-driven, whole-limb alignment analysis. MedAxis delivers accurate, reproducible measurements in seconds."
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
              MedAxis provides automated, precise measurements for critical orthopedic parameters.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard icon={<Bone className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Whole-Limb Alignment" description="Automatically calculates key angles and measurements for comprehensive lower-limb alignment assessment." />
            <FeatureCard icon={<Zap className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Instantaneous Results" description="Reduces measurement time from minutes to seconds, freeing up valuable radiologist and surgeon time." />
            <FeatureCard icon={<Shield className="w-12 h-12 mx-auto mb-4 text-primary" />} title="High Reproducibility" description="AI-driven consistency eliminates inter-observer variability, providing a reliable standard for surgical planning." />
          </BentoGrid>
        </div>
      </section>

      {/* Analysis Section */}
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-8">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">From Image to Insight, Instantly</h2>
              <p className="text-lg text-muted-foreground mb-8">
                MedAxis processes full-limb X-rays to deliver a comprehensive suite of anatomical measurements. The intuitive interface presents critical data points and visual overlays, enabling surgeons to assess alignment and plan interventions with unparalleled speed and confidence.
              </p>
              <Tabs defaultValue="angular" className="w-full mb-8">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="angular">Angular Parameters (10)</TabsTrigger>
                  <TabsTrigger value="length">Length Parameters (6)</TabsTrigger>
                </TabsList>
                <TabsContent value="angular" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>HKA & aHKA:</strong> Hip-Knee-Ankle & Arithmetic HKA</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>LDFA/MDFA:</strong> Lateral/Medial Distal Femoral Angles</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>LPTA/MPTA:</strong> Lateral/Medial Proximal Tibial Angles</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>JLCA & JLO:</strong> Joint Line Convergence & Obliquity</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Valgus Angle</strong> & Mechanical Axis Deviation</span></li>
                  </ul>
                </TabsContent>
                <TabsContent value="length" className="mt-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-muted-foreground text-sm">
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Whole Limb Length</strong> & Limb Length Discrepancy</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Femur, Tibia, & Fibula</strong> individual lengths</span></li>
                    <li className="flex items-start gap-3
                    "><CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" /><span><strong>Mechanical & Anatomical</strong> Axes</span></li>
                  </ul>
                </TabsContent>
              </Tabs>
              <Button size="lg">Request a Demo</Button>
            </div>
            <BentoCard className="bg-card/50 border-border/50 p-6 backdrop-blur-sm elevated-card">
                <Image
                  src="/images/analysis.png"
                  alt="MedAxis Analysis Interface"
                  width={800}
                  height={1000}
                  className="rounded-lg shadow-2xl"
                />
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Streamline Pre-operative Planning</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              MedAxis provides surgeons with the accurate, reliable data they need to make confident pre-operative decisions and improve surgical outcomes.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-3 gap-8">
            <BenefitItem icon={<TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Improved Surgical Accuracy" description="Enhance pre-operative planning with precise, automated measurements for better outcomes." />
            <BenefitItem icon={<Zap className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Reduced OR Time" description="Minimize time spent on intra-operative measurements with reliable pre-operative data." />
            <BenefitItem icon={<Workflow className="w-12 h-12 mx-auto mb-4 text-primary" />} title="Standardized Workflow" description="Create a consistent, efficient workflow from imaging to surgical planning." />
          </BentoGrid>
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
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white display-1 text-balance">Bring Precision to Your Orthopedic Practice</h2>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 text-white/90 text-balance">
              Discover how MedAxis can streamline your pre-operative planning and improve surgical accuracy.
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
