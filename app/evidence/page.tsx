import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Award, FileText, Users, TrendingUp, CheckCircle, ExternalLink, Brain } from "lucide-react"

export default function EvidencePage() {
  return (
    <>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Committed to <span className="text-accent">science</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Our AI solutions are backed by rigorous clinical validation, peer-reviewed research, 
              and continuous improvement through real-world evidence.
            </p>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Awards & Recognition</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Recognized for scientific excellence and innovation in medical AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">Alexander R. Margulis Award</CardTitle>
                <CardDescription className="text-accent font-medium">for scientific excellence 2022</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Recognized for outstanding contribution to radiological research and innovation
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">30+</CardTitle>
                <CardDescription className="text-accent font-medium">Publications</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Peer-reviewed research papers in leading medical journals
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-lg">80+</CardTitle>
                <CardDescription className="text-accent font-medium">Clinical studies</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Multi-center validation studies across diverse patient populations
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Recent Publications</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our research is published in leading medical journals and conferences
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">Radiology</Badge>
                  <span className="text-xs text-muted-foreground">2024</span>
                </div>
                <CardTitle className="text-lg">AI-Powered Breast Cancer Detection in Indian Population</CardTitle>
                <CardDescription>Multi-center validation study of MammoQ AI system</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Comprehensive evaluation of AI performance across diverse Indian patient demographics, 
                  demonstrating 95.2% sensitivity and 94.8% specificity.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read Full Paper</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">European Radiology</Badge>
                  <span className="text-xs text-muted-foreground">2024</span>
                </div>
                <CardTitle className="text-lg">Automated Orthopedic Measurements</CardTitle>
                <CardDescription>Clinical validation of MedAXis precision planning system</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Validation study showing sub-degree accuracy in automated measurement of 
                  lower limb alignment parameters for surgical planning.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read Full Paper</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">Skeletal Radiology</Badge>
                  <span className="text-xs text-muted-foreground">2023</span>
                </div>
                <CardTitle className="text-lg">Population-Specific Brain Atrophy Analysis</CardTitle>
                <CardDescription>AtrofiQ normative data for Indian population</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Establishment of India-specific normative data for brain volume measurements, 
                  improving early dementia detection accuracy.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent">Read Full Paper</span>
                  <ExternalLink className="w-4 h-4 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Clinical Studies */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ongoing Clinical Studies</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Active research collaborations with leading healthcare institutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Max Healthcare Collaboration</CardTitle>
                      <CardDescription>Multi-center validation study</CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">Active</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Comprehensive validation of all RAD AI solutions across 15 Max Healthcare 
                  facilities with 10,000+ patient cases.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>15 participating facilities</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>10,000+ patient cases</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>Expected completion: Q2 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">IIT Bombay Research</CardTitle>
                      <CardDescription>AI algorithm optimization study</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">Active</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Joint research project focusing on algorithm optimization and 
                  performance improvement for Indian patient populations.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>Algorithm optimization focus</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>Population-specific training</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>Expected completion: Q3 2024</span>
                  </div>
                </div>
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
              Explore Evidence
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Access our complete library of clinical evidence, research papers, and validation studies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                View All Evidence <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Download Research Summary
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
