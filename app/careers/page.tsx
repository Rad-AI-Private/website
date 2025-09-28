import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Users, ArrowRight, Heart, Brain, Zap, Shield, Award, ExternalLink } from "lucide-react"

export default function CareersPage() {
  return (
    <>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Join Our <span className="text-accent">Mission</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Help us transform healthcare in India through cutting-edge AI technology. 
              Join a team of passionate innovators, clinicians, and technologists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                View Open Positions <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Learn About Our Culture
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Join RAD AI?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Be part of a mission-driven company that's making a real difference in healthcare
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Mission-Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Work on technology that directly improves patient outcomes and saves lives
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Cutting-Edge Tech</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Work with the latest AI/ML technologies and contribute to breakthrough innovations
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Expert Team</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Learn from world-class clinicians, researchers, and AI experts
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Fast Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Be part of a rapidly growing startup with opportunities for rapid career advancement
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Open Positions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join our team and help shape the future of medical AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs">Engineering</Badge>
                  <span className="text-xs text-muted-foreground">Full-time</span>
                </div>
                <CardTitle className="text-xl">Senior AI/ML Engineer</CardTitle>
                <CardDescription>Develop and optimize AI models for medical imaging</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-accent mr-2" />
                    <span>Gurugram, Haryana (Hybrid)</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>Posted 2 days ago</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  We're looking for an experienced AI/ML engineer to join our core team. 
                  You'll work on developing and optimizing deep learning models for medical imaging applications.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Apply Now</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-xs">Clinical</Badge>
                  <span className="text-xs text-muted-foreground">Full-time</span>
                </div>
                <CardTitle className="text-xl">Clinical Research Associate</CardTitle>
                <CardDescription>Lead clinical validation studies and research</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-accent mr-2" />
                    <span>Delhi NCR (Hybrid)</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>Posted 1 week ago</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Join our clinical team to lead validation studies, work with healthcare partners, 
                  and ensure our AI solutions meet the highest clinical standards.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Apply Now</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Culture</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              What it's like to work at RAD AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold mb-6">Values That Drive Us</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <Heart className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Patient-Centric Innovation</h4>
                    <p className="text-muted-foreground">
                      Every decision we make is guided by how it will improve patient outcomes and healthcare delivery.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <Shield className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Clinical Excellence</h4>
                    <p className="text-muted-foreground">
                      We maintain the highest standards of clinical validation and scientific rigor in everything we do.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                    <Users className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Collaborative Spirit</h4>
                    <p className="text-muted-foreground">
                      We believe the best solutions come from diverse teams working together towards a common goal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Perks & Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center">
                      <Award className="w-4 h-4 text-accent mr-3" />
                      <span>Competitive salary and equity</span>
                    </li>
                    <li className="flex items-center">
                      <Heart className="w-4 h-4 text-accent mr-3" />
                      <span>Health insurance and wellness programs</span>
                    </li>
                    <li className="flex items-center">
                      <Brain className="w-4 h-4 text-accent mr-3" />
                      <span>Learning and development budget</span>
                    </li>
                    <li className="flex items-center">
                      <Zap className="w-4 h-4 text-accent mr-3" />
                      <span>Flexible work arrangements</span>
                    </li>
                    <li className="flex items-center">
                      <Users className="w-4 h-4 text-accent mr-3" />
                      <span>Team building and social events</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Ready to Join Our Mission?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Help us transform healthcare in India through innovative AI technology. 
              We're always looking for passionate individuals to join our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                View Open Positions <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Send Us Your Resume
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
