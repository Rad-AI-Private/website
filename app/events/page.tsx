import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, Users, ExternalLink, ArrowRight, Video, Mic, Brain } from "lucide-react"

export default function EventsPage() {
  return (
    <>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              <span className="text-accent">Events</span> & Conferences
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Join us at industry events, conferences, and webinars to learn about the latest 
              developments in medical AI and connect with healthcare professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Upcoming Events</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't miss our upcoming presentations, webinars, and conference appearances
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Event */}
            <Card className="border-border/50 hover:border-accent/50 transition-colors md:col-span-2 lg:col-span-1">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs">Conference</Badge>
                  <span className="text-xs text-muted-foreground">March 15-17, 2024</span>
                </div>
                <div className="w-full h-48 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-16 h-16 text-accent" />
                </div>
                <CardTitle className="text-xl">RSNA 2024 - AI in Radiology</CardTitle>
                <CardDescription>Radiological Society of North America Annual Meeting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 text-accent mr-2" />
                    <span>March 15-17, 2024</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-accent mr-2" />
                    <span>Chicago, IL, USA</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>9:00 AM - 5:00 PM CST</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  Join our presentation on "AI-Powered Breast Cancer Detection in Diverse Populations" 
                  and visit our booth to see live demonstrations of RAD AI solutions.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Register Now</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-xs">Webinar</Badge>
                  <span className="text-xs text-muted-foreground">March 8, 2024</span>
                </div>
                <div className="w-full h-32 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Video className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-lg">AI in Indian Healthcare</CardTitle>
                <CardDescription>Virtual webinar series</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 text-accent mr-2" />
                    <span>March 8, 2024</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>2:00 PM - 3:00 PM IST</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Learn about the unique challenges and opportunities for AI in Indian healthcare, 
                  featuring case studies from our clinical partners.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Join Webinar</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs">Workshop</Badge>
                  <span className="text-xs text-muted-foreground">March 22, 2024</span>
                </div>
                <div className="w-full h-32 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Mic className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-lg">Hands-on AI Workshop</CardTitle>
                <CardDescription>Interactive training session</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 text-accent mr-2" />
                    <span>March 22, 2024</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-accent mr-2" />
                    <span>Max Healthcare, Delhi</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Hands-on workshop for radiologists to experience RAD AI solutions 
                  in a clinical environment with real case studies.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Register</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Event Categories</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Different types of events we participate in and host
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Conferences</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Major medical and AI conferences where we present our latest research and innovations
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Video className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Webinars</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Online educational sessions covering AI in healthcare, clinical applications, and best practices
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mic className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Workshops</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Hands-on training sessions for healthcare professionals to learn about AI tools and applications
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Panel Discussions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Expert panels discussing the future of AI in healthcare, ethics, and implementation challenges
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Stay Connected
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Subscribe to our events newsletter to never miss an important presentation or workshop
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                Subscribe to Events <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Contact Us About Speaking
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
