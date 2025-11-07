'use client'

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion } from 'framer-motion'
import { useScrollAnimation } from "@/lib/scroll-animation"
import { AnimatedNumber } from "@/components/ui/animated-number"
import LampContainer from "./components/LampHero"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

const StatCard = ({ value, unit, label, description }: { value: number, unit: string, label: string, description: string }) => {
  const { ref, inView, animationVariants } = useScrollAnimation();

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={animationVariants} transition={{ duration: 0.5 }}>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center h-full">
        <CardHeader>
          <CardTitle className="text-4xl md:text-5xl font-bold text-primary mb-2">
            <AnimatedNumber value={value} trigger={inView} />{unit}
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

const SolutionCard = ({ title, description, details, metrics, href }: { title: string, description: string, details: string, metrics: string[], href: string }) => {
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
          <Button variant="link" className="p-0" asChild>
            <Link href={href}>
              Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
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
  const pathname = usePathname();

  // Handle smooth scroll to solutions section when navigating with hash
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#solutions') {
      // Small delay to ensure page is rendered
      setTimeout(() => {
        const element = document.getElementById('solutions');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [pathname]);

  return (
    <>
      {/* Hero Section (Lamp) */}
      <LampContainer className="text-center">
        <motion.div 
          ref={heroAnimation.ref} 
          initial="hidden" 
          animate={heroAnimation.inView ? "visible" : "hidden"} 
          variants={heroAnimation.animationVariants} 
          transition={{ duration: 0.7 }}
          className="w-full"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="flex flex-col items-center justify-center space-y-8 md:space-y-10">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight display-1 text-balance max-w-5xl">
                Precision at Scale.
                <br />
                <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
                  Intelligence in Every Image.
                </span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed px-4">
                AI copilot for radiology. Faster diagnoses. Fewer errors. Better care.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-4">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto px-8 py-6 text-base md:text-lg font-semibold"
                  asChild
                >
                  <Link href="/#solutions">Explore Solutions</Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto px-8 py-6 text-base md:text-lg font-semibold"
                  asChild
                >
                  <Link href="/demo">Request Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </LampContainer>

      {/* Stats Section */}
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground display-2 text-balance">Why AI in Radiology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <StatCard value={50} unit="%" label="faster reporting" description="Real-time workflow automation and case prioritization." />
            <StatCard value={25} unit="%" label="fewer diagnostic errors" description="AI second reads that catch what humans miss." />
            <StatCard value={40} unit="%" label="reduced radiologist burnout" description="Automate the repetitive. Focus on what matters." />
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section className="section">
        <motion.div ref={platformAnimation.ref} initial="hidden" animate={platformAnimation.inView ? "visible" : "hidden"} variants={platformAnimation.animationVariants} transition={{ duration: 0.7, delay: 0.2 }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">One Platform. Every Modality. No Disruption.</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  RadAI integrates directly into your existing PACS infrastructure — no workflow changes, no new software to learn, no data migration required. Just enhanced diagnostic capabilities across all imaging modalities.
                </p>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Native PACS integration via DICOM/HL7</li>
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Cloud or on-premise deployment</li>
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Secondary capture support</li>
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Multi-modality processing</li>
                  <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary flex-shrink-0" /> Structured reporting output</li>
                </ul>
              </div>
              <div className="relative w-full max-w-lg mx-auto lg:mx-0">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-card via-card/95 to-card/90 border border-border/50 shadow-elevated p-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none"></div>
                  <Image
                    src="/images/wf.png"
                    alt="Integration Flow Diagram - Modality to DICOM to PACS to RadAI Platform"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority={false}
                  />
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-tr-full blur-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="section bg-muted/30 scroll-mt-20">
        <motion.div ref={solutionsAnimation.ref} initial="hidden" animate={solutionsAnimation.inView ? "visible" : "hidden"} variants={solutionsAnimation.animationVariants} transition={{ duration: 0.7 }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 display-2 text-balance">Our Solutions</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Purpose-built AI modules for high-impact radiology workflows.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <SolutionCard title="MammoX" description="Breast Cancer Detection" details="Automated BI-RADS scoring and structured reporting for screening mammography." metrics={["95% sensitivity", "50% faster workflow", "PACS-ready integration"]} href="/mammoq" />
              <SolutionCard title="MedAxis" description="Musculoskeletal Measurement" details="Automated whole-limb alignment analysis for orthopedic surgical planning." metrics={["<5 second processing", "<1.5° measurement error", "Eliminates manual calculation"]} href="/medaxis" />
              <SolutionCard title="AtrofiQ" description="Cognitive Decline Detection" details="Advanced brain MRI volumetry for early detection of neurodegeneration." metrics={["<5 minute analysis", "Protocol-agnostic", "Quantitative biomarkers"]} href="/atrofiq" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Partnership Section */}
      <section className="section text-center">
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
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary"></div>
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
        
        <motion.div 
          ref={ctaAnimation.ref} 
          initial="hidden" 
          animate={ctaAnimation.inView ? "visible" : "hidden"} 
          variants={ctaAnimation.animationVariants} 
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative z-10"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h2 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white display-1 text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={ctaAnimation.inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Work with Us
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl max-w-3xl mx-auto mb-12 text-white/90 text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={ctaAnimation.inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Partner with RadAI to deploy next-generation diagnostic AI.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={ctaAnimation.inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button 
                size="xl" 
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold px-8 py-6 text-lg"
                asChild
              >
                <Link href="/demo">Request Demo</Link>
              </Button>
              <Button 
                size="xl" 
                variant="outline"
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white hover:shadow-lg hover:scale-105 transition-all duration-300 backdrop-blur-sm font-semibold px-8 py-6 text-lg"
                asChild
              >
                <Link href="/about">Contact Team</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  )
}
