"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Users, ArrowRight, Heart, Brain, Zap, Shield, Award, ExternalLink } from "lucide-react"

export default function CareersPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Join Our Mission
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Help us transform healthcare in India through cutting-edge AI technology. Join a team of passionate innovators, clinicians, and technologists.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 lg:py-32 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Why Join RadAI?</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Be part of a mission-driven company that's making a real difference in healthcare
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Mission-Driven</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Work on technology that directly improves patient outcomes and saves lives
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Brain className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Cutting-Edge Tech</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Work with the latest AI/ML technologies and contribute to breakthrough innovations
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Expert Team</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Learn from world-class clinicians, researchers, and AI experts
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Fast Growth</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Be part of a rapidly growing startup with opportunities for rapid career advancement
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Open Positions</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join our team and help shape the future of medical AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="border-primary/50 text-primary">Engineering</Badge>
                  <span className="text-sm text-muted-foreground">Full-time</span>
                </div>
                <CardTitle className="text-2xl font-bold">Senior AI/ML Engineer</CardTitle>
                <CardDescription className="text-muted-foreground pt-2">Develop and optimize AI models for medical imaging</CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-5 h-5 text-primary mr-3" />
                    <span>Gurugram, Haryana (Hybrid)</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="w-5 h-5 text-primary mr-3" />
                    <span>Posted 2 days ago</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">
                  We're looking for an experienced AI/ML engineer to join our core team. 
                  You'll work on developing and optimizing deep learning models for medical imaging applications.
                </p>
                <Button variant="outline" className="w-full text-primary border-primary hover:bg-primary/10 hover:text-primary">
                  Apply Now <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="border-blue-400/50 text-blue-400">Clinical</Badge>
                  <span className="text-sm text-muted-foreground">Full-time</span>
                </div>
                <CardTitle className="text-2xl font-bold">Clinical Research Associate</CardTitle>
                <CardDescription className="text-muted-foreground pt-2">Lead clinical validation studies and research</CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-5 h-5 text-blue-400 mr-3" />
                    <span>Delhi NCR (Hybrid)</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="w-5 h-5 text-blue-400 mr-3" />
                    <span>Posted 1 week ago</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">
                  Join our clinical team to lead validation studies, work with healthcare partners, 
                  and ensure our AI solutions meet the highest clinical standards.
                </p>
                <Button variant="outline" className="w-full text-blue-400 border-blue-400 hover:bg-blue-400/10 hover:text-blue-400">
                  Apply Now <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 lg:py-32 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Culture</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              What it's like to work at RadAI
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h3 className="text-3xl font-bold mb-8">Values That Drive Us</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2">Patient-Centric Innovation</h4>
                    <p className="text-muted-foreground">
                      Every decision we make is guided by how it will improve patient outcomes and healthcare delivery.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2">Clinical Excellence</h4>
                    <p className="text-muted-foreground">
                      We maintain the highest standards of clinical validation and scientific rigor in everything we do.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xl mb-2">Collaborative Spirit</h4>
                    <p className="text-muted-foreground">
                      We believe the best solutions come from diverse teams working together towards a common goal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-8">
              <CardHeader>
                <CardTitle className="text-3xl font-bold mb-6">Perks & Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <Award className="w-6 h-6 text-primary" />
                    <span className="text-lg">Competitive salary and equity</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-6 h-6 text-primary" />
                    <span className="text-lg">Health insurance and wellness programs</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Brain className="w-6 h-6 text-primary" />
                    <span className="text-lg">Learning and development budget</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Zap className="w-6 h-6 text-primary" />
                    <span className="text-lg">Flexible work arrangements</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-primary" />
                    <span className="text-lg">Team building and social events</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Join Our Mission?</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Help us transform healthcare in India through innovative AI technology. 
            We're always looking for passionate individuals to join our team.
          </p>
          <div className="flex justify-center gap-6">
            <Button size="xl" variant="secondary" asChild>
              <a href="#open-positions">View Open Positions</a>
            </Button>
            <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              Send Us Your Resume
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
