import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, ExternalLink, ArrowRight, Award, TrendingUp, Users, FileText, Brain } from "lucide-react"

export default function InsightsPage() {
  return (
    <>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              <span className="text-accent">Insights</span> & Updates
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Stay informed about the latest developments in medical AI, company news, 
              and industry insights from RAD AI.
            </p>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Featured in</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Media coverage and industry recognition
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60 mb-16">
            <div className="text-center">
              <div className="w-24 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-bold text-accent">TechCrunch</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-24 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-bold text-accent">Business Wire</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-24 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-bold text-accent">Les Echos</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-24 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-bold text-accent">Maddyness</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-24 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-xs font-bold text-accent">Liberation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">New and noteworthy</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Latest updates, press releases, and company milestones
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Article */}
            <Card className="border-border/50 hover:border-accent/50 transition-colors md:col-span-2 lg:col-span-1">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs">Press Release</Badge>
                  <span className="text-xs text-muted-foreground">05.06.2024</span>
                </div>
                <div className="w-full h-48 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-16 h-16 text-accent" />
                </div>
                <CardTitle className="text-xl">RAD AI Joins Prestigious French Tech Next 120 Program</CardTitle>
                <CardDescription>Internal funding to accelerate global AI radiology vision</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  RAD AI has been selected for the French Tech Next 120 program, recognizing our 
                  innovation in medical AI and commitment to transforming healthcare globally.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read Full Article</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-xs">Press Release</Badge>
                  <span className="text-xs text-muted-foreground">11.03.2024</span>
                </div>
                <div className="w-full h-32 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-lg">RAD AI Announces Strategic Acquisitions</CardTitle>
                <CardDescription>Expanding AI capabilities through strategic partnerships</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Strategic acquisitions to enhance our AI platform capabilities and expand 
                  our reach in the medical imaging market.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read More</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs">Certification</Badge>
                  <span className="text-xs text-muted-foreground">18.02.2024</span>
                </div>
                <div className="w-full h-32 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-lg">MammoQ Receives CDSCO Certification</CardTitle>
                <CardDescription>Regulatory approval for clinical deployment in India</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Our flagship breast cancer screening solution has received CDSCO certification, 
                  enabling clinical deployment across India.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read More</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Industry Insights */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Industry Insights</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert perspectives on the future of medical AI and healthcare technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">The Future of AI in Indian Healthcare</CardTitle>
                    <CardDescription>Dr. Bharat Aggarwal, CMO</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "As we look ahead, AI will become an indispensable tool for radiologists, 
                  not as a replacement, but as a powerful assistant that enhances human expertise 
                  and improves patient outcomes across India's diverse healthcare landscape."
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read Full Article</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Ethical AI in Medical Imaging</CardTitle>
                    <CardDescription>Dr. Kshitij Jadhav, CTO</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "Building trustworthy AI systems requires more than just technical excellence. 
                  It demands a deep understanding of clinical workflows, patient safety, and 
                  the ethical implications of every decision we make."
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read Full Article</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              Stay Updated
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Subscribe to our newsletter for the latest insights, research updates, and industry news
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button size="lg" className="bg-accent hover:bg-accent/90 px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
