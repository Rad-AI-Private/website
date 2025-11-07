'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Target, Globe, Award, Brain, CheckCircle, Users } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import { motion } from "framer-motion"
import AuroraBackground from "../components/AuroraBackground"
import { useScrollAnimation } from "@/lib/scroll-animation"

export default function AboutPage() {
  const teamAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }
  
  const heroAnimation = useScrollAnimation(0.3)
  const teamSectionAnimation = useScrollAnimation(0.2)

  return (
    <>
      {/* Hero Section */}
      <AuroraBackground className="text-center">
        <motion.div
          ref={heroAnimation.ref}
          initial="hidden"
          animate={heroAnimation.inView ? "visible" : "hidden"}
          variants={heroAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28"
        >
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8 border-2 border-primary/20">
              <Users className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 display-1 text-balance">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Empowering radiologists and healthcare providers with subspecialty-level diagnostic expertise worldwide.
            </p>
          </div>
        </motion.div>
      </AuroraBackground>

      {/* Mission & Vision Section */}
      <section className="section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <BentoGrid className="grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <BentoCard className="bg-transparent">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 display-2 text-balance">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                The demand for imaging is growing globally, yet the availability of trained radiologists—especially subspecialists—cannot keep pace. Healthcare providers face increasing pressure to deliver accurate, timely diagnoses despite these constraints.
              </p>
              <p className="text-lg text-muted-foreground">
                At RadAI, we are building clinically validated AI solutions that support radiologists and hospitals in improving diagnostic accuracy, efficiency, and workflow integration. Our tools are trained on diverse datasets, stress-tested in real-world clinical environments, and designed to work seamlessly with existing radiology systems.
              </p>
            </BentoCard>
            <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 p-8 rounded-lg elevated-card">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 border-2 border-primary/20">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold mb-4">Our Vision</CardTitle>
              <p className="text-muted-foreground">
                To be the preferred AI partner for radiologists, hospitals, and diagnostic centers worldwide—delivering reliable subspecialty-level decision support and smarter imaging workflows.
              </p>
            </BentoCard>
          </BentoGrid>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground display-2 text-balance">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The principles that guide everything we do at RadAI
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-2 gap-8">
            <ValueCard icon={<Brain className="w-12 h-12 text-primary" />} title="Innovation with Purpose" description="Every product we build is developed in close collaboration with radiologists and healthcare institutions to address real clinical needs." />
            <ValueCard icon={<Award className="w-12 h-12 text-primary" />} title="Clinical Excellence" description="Our AI systems undergo rigorous validation against expert interpretation and international benchmarks, ensuring safe, reliable, and regulatory-ready deployment." />
            <ValueCard icon={<Globe className="w-12 h-12 text-primary" />} title="Scalable Impact" description="We design solutions that adapt to diverse healthcare settings worldwide—from high-volume tertiary hospitals to resource-limited clinics." />
            <ValueCard icon={<CheckCircle className="w-12 h-12 text-primary" />} title="Transparency & Trust" description="Our explainable AI augments radiologists' judgment, strengthening clinical decision-making while preserving the essential human element in medicine." />
          </BentoGrid>
        </div>
      </section>

      {/* Team Section */}
      <section className="section py-20 md:py-28">
        <motion.div
          ref={teamSectionAnimation.ref}
          initial="hidden"
          animate={teamSectionAnimation.inView ? "visible" : "hidden"}
          variants={teamSectionAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6 border-2 border-primary/20">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground display-2 text-balance">Meet the Team</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">The visionaries, experts, and engineers behind RadAI</p>
          </div>

          <motion.div initial="hidden" animate={teamSectionAnimation.inView ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-primary">Founding Team</h3>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              <TeamMemberCard name="Dr. Bharat Aggarwal" role="Co-Founder" imgSrc="/images/BA.jpg" animation={teamAnimation} />
              <TeamMemberCard name="Dr. Kshitij Jadhav" role="Co-Founder" imgSrc="/images/KJ.jpeg" animation={teamAnimation} />
              <TeamMemberCard name="Mr. Aniket Aman" role="Co-Founder" imgSrc="/images/AA.jpeg" animation={teamAnimation} />
            </div>

            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-primary">Medical Advisory Board</h3>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
              <TeamMemberCard name="Dr. Amit Kumar Sahu" role="Head of Department- Radiology, Max Smart Super Speciality Hospital, Saket, Delhi" imgSrc="/images/AS.png" animation={teamAnimation} />
              <TeamMemberCard name="Dr. Richa Bansal" role="Principal Consultant, Max Super Speciality Hospital, Saket, Delhi" imgSrc="/images/RB.jpeg" animation={teamAnimation} />
            </div>

            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-primary">Key Players</h3>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <TeamMemberCard name="Anshul Kumar Yadav" role="ML Engineer" imgSrc="/images/AY.jpeg" animation={teamAnimation} />
              <TeamMemberCard name="Sadaf Siddiqui" role="Full Stack Developer" imgSrc="/images/SS.jpeg" animation={teamAnimation} />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Collaborations */}
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground display-2 text-balance">Our Partners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-center">
            <div className="flex flex-col items-center gap-6 text-muted-foreground p-8">
                <h3 className="text-2xl font-semibold">Clinical Partner</h3>
                <div className="w-64 h-32 flex items-center justify-center bg-white rounded-lg p-4 shadow-md overflow-hidden">
                  <Image src="/images/max.png" alt="Max Healthcare" width={200} height={80} className="object-contain" />
                </div>
            </div>
            <div className="flex flex-col items-center gap-6 text-muted-foreground p-8">
                <h3 className="text-2xl font-semibold">Technical Partner</h3>
                <div className="w-64 h-32 flex items-center justify-center bg-white rounded-lg p-4 shadow-md overflow-hidden">
                  <Image src="/images/IIT.jpeg" alt="KCDH, IIT Bombay" width={120} height={80} className="object-contain" />
                </div>
            </div>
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
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white display-1 text-balance">
              Join Us in Transforming Healthcare
            </h2>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 text-white/90 text-balance">
              Whether you are a healthcare provider, researcher, or technology partner, we would love to explore how we can work together.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
              <Button 
                size="xl" 
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold px-8 py-6 text-lg"
                asChild
              >
                <a href="/careers">Join Our Team</a>
              </Button>
              <Button 
                size="xl" 
                variant="outline"
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white hover:shadow-lg hover:scale-105 transition-all duration-300 backdrop-blur-sm font-semibold px-8 py-6 text-lg"
              >
                Partner With Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

const ValueCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 p-8 rounded-lg flex items-center gap-6 elevated-card">
    <div className="w-20 h-20 bg-primary/10 rounded-full flex-shrink-0 flex items-center justify-center border-2 border-primary/20">
      {icon}
    </div>
    <div className="text-left">
      <CardTitle className="text-xl font-bold mb-2">{title}</CardTitle>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </BentoCard>
)

const TeamMemberCard = ({ name, role, imgSrc, animation }: { name: string, role: string, imgSrc: string, animation: any }) => (
  <motion.div variants={animation}>
    <Card className="group bg-gradient-to-br from-card/50 via-card/40 to-card/30 border-2 border-border/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 text-center overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <CardHeader className="p-8">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <Image 
            src={imgSrc} 
            alt={name} 
            width={160} 
            height={160} 
            className="relative rounded-full mx-auto shadow-xl border-4 border-border/50 group-hover:border-primary/50 transition-all duration-300 group-hover:scale-105" 
          />
        </div>
        <CardTitle className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{name}</CardTitle>
        <CardDescription className="text-primary/90 font-medium text-sm leading-relaxed">{role}</CardDescription>
      </CardHeader>
    </Card>
  </motion.div>
)
