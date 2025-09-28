import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Brain, Heart, Bone, CheckCircle, Clock, Award, Zap, Shield } from "lucide-react"

export default function AICopilotPage() {
  return (
    <>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-accent/10 text-accent border-accent/20">
              New: RAD AI acquires advanced imaging technologies
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
              See beyond with <span className="text-accent block">AI</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
              Building a holistic AI copilot for medical imaging that enhances diagnostic accuracy, 
              accelerates workflow, and improves patient care across all imaging modalities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                Explore Solutions <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Get a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Building a holistic AI copilot for medical imaging</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Improved patient care</h3>
              <p className="text-muted-foreground">AI-powered insights that help radiologists deliver faster, more accurate diagnoses</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Increased diagnostic accuracy</h3>
              <p className="text-muted-foreground">Clinical-grade AI models trained on diverse Indian patient populations</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Accelerated workflow</h3>
              <p className="text-muted-foreground">Seamless PACS integration with real-time AI assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Among India's most adopted AI solutions</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center mb-16">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">2000+</div>
              <div className="text-muted-foreground">Health institutions</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">50M+</div>
              <div className="text-muted-foreground">Patient exams per year</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">25+</div>
              <div className="text-muted-foreground">States across India</div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold mb-8">Trusted by</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Award className="w-8 h-8 text-accent" />
                </div>
                <div className="text-sm font-medium">Max Healthcare</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Brain className="w-8 h-8 text-accent" />
                </div>
                <div className="text-sm font-medium">IIT Bombay</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-8 h-8 text-accent" />
                </div>
                <div className="text-sm font-medium">CDSCO Certified</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <div className="text-sm font-medium">Leading Hospitals</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Explore solutions across medical imaging</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AI solutions covering the most critical imaging modalities in Indian healthcare
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* MammoQ */}
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Heart className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">CE</Badge>
                    <Badge variant="outline" className="text-xs">CDSCO</Badge>
                  </div>
                </div>
                <CardTitle className="text-2xl mb-2">MammoQ</CardTitle>
                <CardDescription className="text-accent font-semibold text-lg">
                  Precision AI for Early Breast Cancer Detection
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  A new standard for breast cancer screening with automated BIRADS scoring, 
                  risk stratification, and clinical-grade reporting.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>95%+ sensitivity and specificity</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>50% faster reporting time</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-accent mr-2" />
                    <span>BIRADS compliant reporting</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* MedAXis */}
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Bone className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">CE</Badge>
                    <Badge variant="outline" className="text-xs">CDSCO</Badge>
                  </div>
                </div>
                <CardTitle className="text-2xl mb-2">MedAXis</CardTitle>
                <CardDescription className="text-accent font-semibold text-lg">
                  Save time, automate MSK measurements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Automated measurement and analysis of whole lower limb radiographs for 
                  surgical planning and alignment assessment.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>8+ critical measurements automated</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>&lt;5 second processing time</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-accent mr-2" />
                    <span>&lt;1.5° measurement accuracy</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* AtrofiQ */}
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Brain className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">CE</Badge>
                    <Badge variant="outline" className="text-xs">CDSCO</Badge>
                  </div>
                </div>
                <CardTitle className="text-2xl mb-2">AtrofiQ</CardTitle>
                <CardDescription className="text-accent font-semibold text-lg">
                  Precision Diagnoses of Neurological Disorders
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Advanced brain MRI analysis for early detection of cognitive decline 
                  with India-specific normative data.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-accent mr-2" />
                    <span>Protocol-agnostic analysis</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-accent mr-2" />
                    <span>&lt;5 minutes processing</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-accent mr-2" />
                    <span>India-specific normative data</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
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
              Learn more about how RAD AI can improve radiology workflows
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-lg px-8">
                Get a Demo <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
