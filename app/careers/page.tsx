'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Users, ArrowRight, Heart, Brain, Zap, Shield, Award, ExternalLink } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import { motion } from "framer-motion"
import AuroraBackground from "../components/AuroraBackground"

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <AuroraBackground className="text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="Join Our Mission"
            className="text-5xl md:text-6xl font-bold mb-6 display-1 text-balance"
          />
          <AnimatedText
            text="Help us transform healthcare in India through cutting-edge AI technology. Join a team of passionate innovators, clinicians, and technologists."
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance"
            animation={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          />
        </div>
      </AuroraBackground>

      {/* Why Join Us Section */}
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground display-2 text-balance">Why Join RadAI?</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Be part of a mission-driven company that is making a real difference in healthcare.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard icon={<Heart />} title="Mission-Driven" description="Work on technology that directly improves patient outcomes and saves lives." />
            <ValueCard icon={<Brain />} title="Cutting-Edge Tech" description="Work with the latest AI/ML technologies and contribute to breakthrough innovations." />
            <ValueCard icon={<Users />} title="Expert Team" description="Learn from world-class clinicians, researchers, and AI experts." />
            <ValueCard icon={<Zap />} title="Fast Growth" description="Be part of a rapidly growing startup with opportunities for rapid career advancement." />
          </BentoGrid>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions" className="section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground display-2 text-balance">Open Positions</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join our team and help shape the future of medical AI.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <JobCard
              category="Engineering"
              title="Senior AI/ML Engineer"
              description="Develop and optimize AI models for medical imaging."
              location="Gurugram, Haryana (Hybrid)"
              posted="2 days ago"
              details="We are looking for an experienced AI/ML engineer to join our core team. You will work on developing and optimizing deep learning models for medical imaging applications."
              badgeColor="text-primary border-primary"
              buttonColor="text-primary border-primary hover:bg-primary/10 hover:text-primary"
            />
            <JobCard
              category="Clinical"
              title="Clinical Research Associate"
              description="Lead clinical validation studies and research."
              location="Delhi NCR (Hybrid)"
              posted="1 week ago"
              details="Join our clinical team to lead validation studies, work with healthcare partners, and ensure our AI solutions meet the highest clinical standards."
              badgeColor="text-blue-400 border-blue-400"
              buttonColor="text-blue-400 border-blue-400 hover:bg-blue-400/10 hover:text-blue-400"
            />
          </BentoGrid>
        </div>
      </section>

      {/* Company Culture Section */}
      <section className="section bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground display-2 text-balance">Our Culture</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              What it is like to work at RadAI.
            </p>
          </div>
          <BentoGrid className="grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <BentoCard className="bg-transparent">
              <h3 className="text-3xl font-bold mb-8">Values That Drive Us</h3>
              <div className="space-y-6">
                <CultureValue icon={<Heart />} title="Patient-Centric Innovation" description="Every decision we make is guided by how it will improve patient outcomes and healthcare delivery." />
                <CultureValue icon={<Shield />} title="Clinical Excellence" description="We maintain the highest standards of clinical validation and scientific rigor in everything we do." />
                <CultureValue icon={<Users />} title="Collaborative Spirit" description="We believe the best solutions come from diverse teams working together towards a common goal." />
              </div>
            </BentoCard>
            <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm p-8 rounded-lg elevated-card">
              <CardHeader>
                <CardTitle className="text-3xl font-bold mb-6">Perks & Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center gap-3"><Award className="w-6 h-6 text-primary" /><span className="text-lg">Competitive salary and equity</span></li>
                  <li className="flex items-center gap-3"><Heart className="w-6 h-6 text-primary" /><span className="text-lg">Health insurance and wellness programs</span></li>
                  <li className="flex items-center gap-3"><Brain className="w-6 h-6 text-primary" /><span className="text-lg">Learning and development budget</span></li>
                  <li className="flex items-center gap-3"><Zap className="w-6 h-6 text-primary" /><span className="text-lg">Flexible work arrangements</span></li>
                  <li className="flex items-center gap-3"><Users className="w-6 h-6 text-primary" /><span className="text-lg">Team building and social events</span></li>
                </ul>
              </CardContent>
            </BentoCard>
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
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white display-1 text-balance">Ready to Join Our Mission?</h2>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 text-white/90 text-balance">
              Help us transform healthcare in India through innovative AI technology. We are always looking for passionate individuals to join our team.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6">
              <Button 
                size="xl" 
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90 hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold px-8 py-6 text-lg"
                asChild
              >
                <a href="#open-positions">View Open Positions</a>
              </Button>
              <Button 
                size="xl" 
                variant="outline"
                className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white hover:shadow-lg hover:scale-105 transition-all duration-300 backdrop-blur-sm font-semibold px-8 py-6 text-lg"
              >
                Send Us Your Resume
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

const ValueCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80 p-8 rounded-lg">
    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
      {icon}
    </div>
    <CardTitle className="text-xl font-bold mb-4">{title}</CardTitle>
    <p className="text-muted-foreground">{description}</p>
  </BentoCard>
)

const JobCard = ({ category, title, description, location, posted, details, badgeColor, buttonColor }: { category: string, title: string, description: string, location: string, posted: string, details: string, badgeColor: string, buttonColor: string }) => (
  <BentoCard className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 p-8 rounded-lg">
    <CardHeader className="p-0">
      <div className="flex items-center justify-between mb-4">
        <Badge variant="secondary" className={badgeColor}>{category}</Badge>
        <span className="text-sm text-muted-foreground">Full-time</span>
      </div>
      <CardTitle className="text-2xl font-bold">{title}</CardTitle>
      <CardDescription className="text-muted-foreground pt-2">{description}</CardDescription>
    </CardHeader>
    <CardContent className="p-0 pt-6">
      <div className="space-y-3 mb-6">
        <div className="flex items-center text-muted-foreground"><MapPin className="w-5 h-5 text-primary mr-3" /><span>{location}</span></div>
        <div className="flex items-center text-muted-foreground"><Clock className="w-5 h-5 text-primary mr-3" /><span>Posted {posted}</span></div>
      </div>
      <p className="text-muted-foreground mb-6">{details}</p>
      <Button variant="outline" className={`w-full ${buttonColor}`}>Apply Now <ExternalLink className="w-4 h-4 ml-2" /></Button>
    </CardContent>
  </BentoCard>
)

const CultureValue = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="flex items-start space-x-4">
    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">{icon}</div>
    <div>
      <h4 className="font-semibold text-xl mb-2">{title}</h4>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </div>
)
