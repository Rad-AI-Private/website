'use client'

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, MapPin, Clock, Calendar, Users, Building, ArrowRight, LifeBuoy, CheckCircle2, Sparkles, Loader2 } from "lucide-react"
import { AnimatedText } from "@/components/ui/animated-text"
import { BentoCard, BentoGrid } from "@/components/ui/animated-bento-grid"
import { motion } from "framer-motion"
import { toast } from "sonner"
import AuroraBackground from "../components/AuroraBackground"
import { useScrollAnimation } from "@/lib/scroll-animation"

export default function DemoPage() {
  const formAnimation = useScrollAnimation(0.2)
  const infoAnimation = useScrollAnimation(0.3)
  const ctaAnimation = useScrollAnimation(0.2)
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    institution: '',
    interest: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.institution) {
      toast.error('Please fill in all required fields')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Demo request submitted successfully! We\'ll get back to you within 24 hours.')
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          institution: '',
          interest: '',
          message: '',
        })
      } else {
        toast.error(data.error || 'Failed to submit demo request. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      toast.error('An error occurred. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value,
    }))
  }

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      interest: value,
    }))
  }
  return (
    <>
      {/* Hero Section */}
      <AuroraBackground className="text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedText
            text="Get a Demo"
            className="text-5xl md:text-6xl font-bold mb-6 display-1 text-balance"
          />
          <AnimatedText
            text="Experience RadAI’s powerful medical imaging solutions firsthand. Schedule a personalized demonstration tailored to your healthcare facility’s needs."
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance"
            animation={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          />
        </div>
      </AuroraBackground>

      {/* Form & Info Section */}
      <section className="section py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <BentoGrid className="grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Demo Request Form */}
            <motion.div
              ref={formAnimation.ref}
              initial="hidden"
              animate={formAnimation.inView ? "visible" : "hidden"}
              variants={formAnimation.animationVariants}
              transition={{ duration: 0.7 }}
            >
              <Card className="group relative h-full bg-gradient-to-br from-card via-card/95 to-card/90 border-2 border-border/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-secondary"></div>
                <CardHeader className="p-8 pb-6">
                  <div className="inline-flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-sm font-semibold text-primary uppercase tracking-wider">Request Demo</span>
                  </div>
                  <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-4">Request a Personalized Demo</CardTitle>
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    Fill out the form below and we will schedule a demonstration tailored to your healthcare facility's needs.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm font-semibold text-foreground">First Name*</Label>
                        <Input 
                          id="firstName" 
                          placeholder="Enter your first name" 
                          className="h-11 border-border/50 focus:border-primary focus:ring-primary/20 transition-all" 
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm font-semibold text-foreground">Last Name*</Label>
                        <Input 
                          id="lastName" 
                          placeholder="Enter your last name" 
                          className="h-11 border-border/50 focus:border-primary focus:ring-primary/20 transition-all" 
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email Address*</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="Enter your email address" 
                        className="h-11 border-border/50 focus:border-primary focus:ring-primary/20 transition-all" 
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="institution" className="text-sm font-semibold text-foreground">Institution/Hospital Name*</Label>
                      <Input 
                        id="institution" 
                        placeholder="Enter your institution name" 
                        className="h-11 border-border/50 focus:border-primary focus:ring-primary/20 transition-all" 
                        value={formData.institution}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interest" className="text-sm font-semibold text-foreground">Primary Interest</Label>
                      <Select value={formData.interest} onValueChange={handleSelectChange}>
                        <SelectTrigger className="h-11 border-border/50 focus:border-primary focus:ring-primary/20 transition-all">
                          <SelectValue placeholder="What interests you most?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mammoq">MammoQ - Breast Cancer Screening</SelectItem>
                          <SelectItem value="medaxis">MedAXis - Orthopedic Planning</SelectItem>
                          <SelectItem value="atrofiq">AtrofiQ - Brain Analysis</SelectItem>
                          <SelectItem value="platform">Complete Platform Overview</SelectItem>
                          <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-semibold text-foreground">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your specific needs or questions..." 
                        rows={4} 
                        className="border-border/50 focus:border-primary focus:ring-primary/20 transition-all resize-none" 
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>
                    <Button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100" 
                      size="lg"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Demo <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information & Benefits */}
            <div className="space-y-8 mt-8 lg:mt-0">
              <motion.div
                ref={infoAnimation.ref}
                initial="hidden"
                animate={infoAnimation.inView ? "visible" : "hidden"}
                variants={infoAnimation.animationVariants}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <Card className="group relative h-full bg-gradient-to-br from-card via-card/95 to-card/90 border-2 border-border/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-secondary"></div>
                  <CardHeader className="p-8 pb-6">
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                        <Calendar className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-sm font-semibold text-primary uppercase tracking-wider">What to Expect</span>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-bold text-foreground mb-2">What to Expect</CardTitle>
                    <CardDescription className="text-muted-foreground text-base leading-relaxed">
                      Your personalized demo will include:
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 space-y-5">
                    <InfoItem icon={<Users className="w-5 h-5 text-primary" />} text="Live demonstration of AI solutions" />
                    <InfoItem icon={<Building className="w-5 h-5 text-primary" />} text="Integration with your existing systems" />
                    <InfoItem icon={<Calendar className="w-5 h-5 text-primary" />} text="Customized implementation timeline" />
                    <InfoItem icon={<LifeBuoy className="w-5 h-5 text-primary" />} text="Q&A session with our experts" />
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial="hidden"
                animate={infoAnimation.inView ? "visible" : "hidden"}
                variants={infoAnimation.animationVariants}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <Card className="group relative h-full bg-gradient-to-br from-card via-card/95 to-card/90 border-2 border-border/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-secondary"></div>
                  <CardHeader className="p-8 pb-6">
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-sm font-semibold text-primary uppercase tracking-wider">Direct Contact</span>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-bold text-foreground mb-2">Direct Contact</CardTitle>
                    <CardDescription className="text-muted-foreground text-base leading-relaxed">
                      Reach out to us for immediate assistance.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 space-y-6">
                    <ContactItem icon={<Mail className="w-5 h-5 text-primary" />} title="Email" value="info@radailabs.in" href="mailto:info@radailabs.in" />
                    <ContactItem icon={<MapPin className="w-5 h-5 text-primary" />} title="Address" value="New Delhi, India" />
                    <ContactItem icon={<Clock className="w-5 h-5 text-primary" />} title="Business Hours" value="Mon-Fri: 9:00 AM - 6:00 PM IST" />
                  </CardContent>
                </Card>
              </motion.div>
            </div>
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
        
        <motion.div
          ref={ctaAnimation.ref}
          initial="hidden"
          animate={ctaAnimation.inView ? "visible" : "hidden"}
          variants={ctaAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ctaAnimation.inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-8 backdrop-blur-sm border-2 border-white/30">
              <LifeBuoy className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white display-1 text-balance">We are Here to Help</h2>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 text-white/90 text-balance">
              Our team typically responds to demo requests within 24 hours. We look forward to connecting with you.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-white/80 mb-8">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-white" />
                <span className="text-sm md:text-base">Quick Response</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-white" />
                <span className="text-sm md:text-base">Expert Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-white" />
                <span className="text-sm md:text-base">Customized Solutions</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}

const InfoItem = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
  <div className="group/item flex items-start gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors">
    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-primary/20 group-hover/item:bg-primary/20 group-hover/item:scale-110 transition-all duration-300">
      {icon}
    </div>
    <span className="text-muted-foreground leading-relaxed pt-2 group-hover/item:text-foreground transition-colors">{text}</span>
  </div>
)

const ContactItem = ({ icon, title, value, href }: { icon: React.ReactNode, title: string, value: string, href?: string }) => (
  <div className="group/item flex items-start gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors">
    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 border border-primary/20 group-hover/item:bg-primary/20 group-hover/item:scale-110 transition-all duration-300">
      {icon}
    </div>
    <div className="flex-1 pt-2">
      <div className="font-semibold text-foreground mb-1">{title}</div>
      {href ? (
        <a href={href} className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group-hover/item:text-foreground">
          {value}
          <ArrowRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
        </a>
      ) : (
        <div className="text-muted-foreground group-hover/item:text-foreground transition-colors">{value}</div>
      )}
    </div>
  </div>
)
