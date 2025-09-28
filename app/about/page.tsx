import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Target, Heart, Users, Award, CheckCircle, Globe, Brain } from "lucide-react"

export default function AboutPage() {
  return (
    <>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Building the future of <span className="text-accent">AI radiology</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto leading-relaxed">
              Making subspecialty-level diagnostic expertise accessible across India
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                With only 20,000 radiologists serving 1.4 billion people, India faces a critical shortage of specialized imaging expertise.
              </p>
              <p className="text-lg text-muted-foreground">
                We're building AI solutions specifically designed for India's healthcare ecosystem - trained on Indian data, validated in Indian hospitals, and built for Indian doctors.
              </p>
            </div>
            <div className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-2">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle>Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    To become India's leading provider of AI-powered radiology solutions, making subspecialty-level 
                    diagnostic expertise accessible to every healthcare facility across the country.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at RAD AI
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Innovation with Purpose</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Every solution we develop addresses real clinical needs identified through direct partnership 
                  with practicing radiologists and healthcare institutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Clinical Excellence</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  We maintain the highest standards of clinical validation, ensuring our AI solutions meet or 
                  exceed the performance of expert human interpretation.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Inclusive Healthcare</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Our technology is designed to work across India's diverse healthcare infrastructure, 
                  from tertiary care centers to rural clinics.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-lg">Transparency & Trust</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  We believe in explainable AI that enhances rather than replaces physician judgment, 
                  maintaining the critical human element in medical decision-making.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert clinicians and technologists leading the future of medical AI
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-12 h-12 text-accent" />
                </div>
                <CardTitle>Dr. Bharat Aggarwal</CardTitle>
                <CardDescription className="text-accent font-medium">Co-Founder & Chief Medical Officer</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Board-certified diagnostic radiologist with specialized expertise in musculoskeletal and breast imaging. 
                  Dr. Aggarwal brings over a decade of clinical experience and has co-authored multiple peer-reviewed 
                  publications in high-impact radiology journals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-12 h-12 text-accent" />
                </div>
                <CardTitle>Dr. Kshitij Jadhav</CardTitle>
                <CardDescription className="text-accent font-medium">Co-Founder & Chief Technology Officer</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  AI/ML expert with international research experience and publications in PNAS, Scientific Reports, 
                  and leading AI conferences. Dr. Jadhav leads our technical innovation and ensures our AI solutions 
                  meet the highest standards of clinical applicability.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-12 h-12 text-accent" />
                </div>
                <CardTitle>Dr. Amit Kumar Sahu</CardTitle>
                <CardDescription className="text-accent font-medium">Clinical Lead, Orthopedic Solutions</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Orthopedic surgery specialist with extensive experience in joint replacement and surgical planning. 
                  Dr. Sahu leads clinical validation for our orthopedic AI solutions and ensures alignment with 
                  surgical workflow requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Join Us in Transforming Healthcare
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Whether you're a healthcare provider, researcher, or technology partner, we'd love to explore how we can work together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                Join Our Team
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Partner With Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
