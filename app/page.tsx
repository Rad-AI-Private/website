'use client'

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"
import { motion } from 'framer-motion'
import { useScrollAnimation } from "@/lib/scroll-animation"
import { AnimatedNumber } from "@/components/ui/animated-number"

const StatCard = ({ value, unit, label, description }: { value: number, unit: string, label: string, description: string }) => {
  const { ref, inView, animationVariants } = useScrollAnimation();

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={animationVariants} transition={{ duration: 0.5 }}>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center h-full">
        <CardHeader>
          <CardTitle className="text-4xl md:text-5xl font-bold text-primary mb-2">
            <AnimatedNumber value={value} />{unit}
          </CardTitle>
          <CardDescription className="text-lg font-semibold">{label}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

const SolutionCard = ({ title, description, details, metrics }: { title: string, description: string, details: string, metrics: string[] }) => {
  const { ref, inView, animationVariants } = useScrollAnimation();

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={animationVariants} transition={{ duration: 0.5, delay: 0.2 }}>
      <Card className="flex flex-col h-full bg-card/60 hover:bg-card/90 transition-all border-border/50 hover:border-primary/50">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground mb-4">{details}</p>
          <ul className="text-sm text-muted-foreground space-y-2 mb-6">
            {metrics.map((metric, i) => <li key={i}>• {metric}</li>)}
          </ul>
        </CardContent>
        <div className="p-6 pt-0">
          <Button variant="link" className="p-0">Learn More <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
      </Card>
    </motion.div>
  )
}

export default function AICompanionPage() {
  const heroAnimation = useScrollAnimation(0.5);
  const platformAnimation = useScrollAnimation(0.3);
  const solutionsAnimation = useScrollAnimation(0.2);
  const partnerAnimation = useScrollAnimation(0.3);
  const ctaAnimation = useScrollAnimation(0.5);

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <motion.div ref={heroAnimation.ref} initial="hidden" animate={heroAnimation.inView ? "visible" : "hidden"} variants={heroAnimation.animationVariants} transition={{ duration: 0.7 }}>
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
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Why AI in Radiology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <StatCard value={50} unit="%" label="faster reporting" description="Real-time workflow automation and case prioritization." />
            <StatCard value={25} unit="%" label="fewer diagnostic errors" description="AI second reads that catch what humans miss." />
            <StatCard value={40} unit="%" label="reduced radiologist burnout" description="Automate the repetitive. Focus on what matters." />
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section className="py-20 lg:py-32">
        <motion.div ref={platformAnimation.ref} initial="hidden" animate={platformAnimation.inView ? "visible" : "hidden"} variants={platformAnimation.animationVariants} transition={{ duration: 0.7, delay: 0.2 }}>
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
                <div className="text-center p-4 border-2 border-dashed rounded-lg">
                  <p className="font-semibold mb-2">Integration Flow Diagram</p>
                  <p className="text-sm">(Modality → DICOM → PACS ↔ RadAI Platform)</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 lg:py-32 bg-muted/30">
        <motion.div ref={solutionsAnimation.ref} initial="hidden" animate={solutionsAnimation.inView ? "visible" : "hidden"} variants={solutionsAnimation.animationVariants} transition={{ duration: 0.7 }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Solutions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Purpose-built AI modules for high-impact radiology workflows.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <SolutionCard title="MammoX" description="Breast Cancer Detection" details="Automated BI-RADS scoring and structured reporting for screening mammography." metrics={["95% sensitivity", "50% faster workflow", "PACS-ready integration"]} />
              <SolutionCard title="MedAxis" description="Musculoskeletal Measurement" details="Automated whole-limb alignment analysis for orthopedic surgical planning." metrics={["<5 second processing", "<1.5° measurement error", "Eliminates manual calculation"]} />
              <SolutionCard title="AtrofiQ" description="Cognitive Decline Detection" details="Advanced brain MRI volumetry for early detection of neurodegeneration." metrics={["<5 minute analysis", "Protocol-agnostic", "Quantitative biomarkers"]} />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Partnership Section */}
      <section className="py-20 lg:py-32 text-center">
        <motion.div ref={partnerAnimation.ref} initial="hidden" animate={partnerAnimation.inView ? "visible" : "hidden"} variants={partnerAnimation.animationVariants} transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12">Built in India, for the world.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-center">
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                  <p className="text-lg font-semibold">Clinical Partner</p>
                  <div className="w-64 h-32 flex items-center justify-center bg-white rounded-lg p-4 shadow-md overflow-hidden">
                    <Image src="/images/max.png" alt="Max Healthcare" width={200} height={80} className="object-contain" />
                  </div>
              </div>
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                  <p className="text-lg font-semibold">Technical Partner</p>
                  <div className="w-64 h-32 flex items-center justify-center bg-white rounded-lg p-4 shadow-md overflow-hidden">
                    <Image src="/images/IIT.jpeg" alt="IIT Bombay" width={120} height={80} className="object-contain" />
                  </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-primary/90 text-primary-foreground">
        <motion.div ref={ctaAnimation.ref} initial="hidden" animate={ctaAnimation.inView ? "visible" : "hidden"} variants={ctaAnimation.animationVariants} transition={{ duration: 0.7, delay: 0.3 }}>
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
        </motion.div>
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
