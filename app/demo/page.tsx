import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Calendar, Users, Building, ArrowRight } from "lucide-react"

export default function DemoPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Get a <span className="text-accent">Demo</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Experience RAD AI's powerful medical imaging solutions firsthand. 
              Schedule a personalized demonstration tailored to your healthcare facility's needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Demo Request Form */}
            <div>
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl">Request a Demo</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll schedule a personalized demonstration for your team.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <Label htmlFor="phone">Phone Number*</Label>
                    <Input id="phone" type="tel" placeholder="Enter your phone number" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="jobTitle">Job Title*</Label>
                    <Input id="jobTitle" placeholder="e.g., Chief Radiologist" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="institution">Institution/Hospital Name*</Label>
                    <Input id="institution" placeholder="Enter your institution name" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="facilityType">Type of Facility</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select facility type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hospital">Hospital</SelectItem>
                        <SelectItem value="diagnostic">Diagnostic Center</SelectItem>
                        <SelectItem value="clinic">Clinic</SelectItem>
                        <SelectItem value="research">Research Institution</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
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
                  
                  <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
                    Request Demo <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-xl">Direct Contact</CardTitle>
                  <CardDescription>Reach out to us directly for immediate assistance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <div className="text-sm text-muted-foreground">info@radai.co.in</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-sm text-muted-foreground">+91-XXX-XXX-XXXX</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Address</div>
                      <div className="text-sm text-muted-foreground">Gurugram, Haryana, India</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Business Hours</div>
                      <div className="text-sm text-muted-foreground">Mon-Fri: 9:00 AM - 6:00 PM IST</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Demo Benefits */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-xl">What to Expect</CardTitle>
                  <CardDescription>Your personalized demo will include</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-sm">Live demonstration of AI solutions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                      <Building className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-sm">Integration with your existing systems</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-sm">Customized implementation timeline</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-sm">Q&A session with our experts</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-4">We're Here to Help</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our team typically responds to demo requests within 24 hours. For urgent requests, 
                please call us directly during business hours.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-accent mb-2">&lt; 24 hrs</div>
                  <div className="text-sm text-muted-foreground">Demo Response Time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-2">Immediate</div>
                  <div className="text-sm text-muted-foreground">Phone Support</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Technical Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

