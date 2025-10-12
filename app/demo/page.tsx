"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, MapPin, Clock, Calendar, Users, Building, ArrowRight, LifeBuoy } from "lucide-react"

export default function DemoPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Get a Demo
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience RadAI’s powerful medical imaging solutions firsthand. Schedule a personalized demonstration tailored to your healthcare facility’s needs.
          </p>
        </div>
      </section>

      {/* Form & Info Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Demo Request Form */}
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-4 sm:p-8">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-foreground">Request a Personalized Demo</CardTitle>
                <CardDescription className="text-muted-foreground pt-2">
                  Fill out the form below and we'll schedule a demonstration for your team.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name*</Label>
                    <Input id="firstName" placeholder="Enter your first name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name*</Label>
                    <Input id="lastName" placeholder="Enter your last name" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address*</Label>
                  <Input id="email" type="email" placeholder="Enter your email address" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="institution">Institution/Hospital Name*</Label>
                  <Input id="institution" placeholder="Enter your institution name" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="interest">Primary Interest</Label>
                  <Select>
                    <SelectTrigger>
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
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your specific needs or questions..." 
                    rows={4} 
                  />
                </div>
                
                <Button className="w-full" size="lg">
                  Request Demo <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information & Benefits */}
            <div className="space-y-8 mt-8 lg:mt-0">
              <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">What to Expect</CardTitle>
                  <CardDescription className="text-muted-foreground pt-2">Your personalized demo will include:</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-muted-foreground">Live demonstration of AI solutions</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Building className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-muted-foreground">Integration with your existing systems</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-muted-foreground">Customized implementation timeline</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <LifeBuoy className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-muted-foreground">Q&A session with our experts</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Direct Contact</CardTitle>
                  <CardDescription className="text-muted-foreground pt-2">Reach out to us for immediate assistance.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Email</div>
                      <a href="mailto:info@radai.co.in" className="text-muted-foreground hover:text-primary transition-colors">info@radai.co.in</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Address</div>
                      <div className="text-muted-foreground">New Delhi, India</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Business Hours</div>
                      <div className="text-muted-foreground">Mon-Fri: 9:00 AM - 6:00 PM IST</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">We're Here to Help</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Our team typically responds to demo requests within 24 hours. We look forward to connecting with you.
          </p>
        </div>
      </section>
    </>
  )
}
