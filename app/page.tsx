import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-40 text-center bg-grid-slate-50/[0.05]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
            Precision at Scale. Intelligence in Every Image.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 text-balance">
            AI copilot for radiology. Faster diagnoses. Fewer errors. Better care.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="#solutions">Explore Solutions</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/demo">Request Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why AI in Radiology Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">30–50%</h2>
              <p className="text-muted-foreground text-balance">
                faster reporting with real-time workflow automation and case prioritization.
              </p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">20–25%</h2>
              <p className="text-muted-foreground text-balance">
                fewer diagnostic errors with AI second reads that catch what humans miss.
              </p>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-primary mb-2">Reduced</h2>
              <p className="text-muted-foreground text-balance">
                radiologist burnout by automating the repetitive to focus on what matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solutions Section */}
      <section id="solutions" className="py-20 lg:py-28 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Our Solutions
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">MammoX</CardTitle>
                <CardDescription>Breast Cancer Detection</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Automated BI-RADS scoring and structured reporting.</p>
                <div className="text-sm font-semibold mb-4">95% sensitivity | 50% faster workflow | PACS-ready</div>
                <Button variant="link" className="p-0" asChild>
                  <Link href="/mammoq">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">MedAxis</CardTitle>
                <CardDescription>Musculoskeletal Measurement</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Whole-limb alignment for surgical planning.</p>
                <div className="text-sm font-semibold mb-4">&lt;5 second processing | &lt;1.5° error margin | Zero manual calculation</div>
                <Button variant="link" className="p-0" asChild>
                  <Link href="/medaxis">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">AtrofIQ</CardTitle>
                <CardDescription>Cognitive Decline Detection</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Brain MRI volumetry for early neurodegeneration.</p>
                <div className="text-sm font-semibold mb-4">&lt;5 minute analysis | Protocol-agnostic | Quantitative tracking</div>
                <Button variant="link" className="p-0" asChild>
                  <Link href="/atrofiq">Learn More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Built for Real Workflows Section */}
      <section className="py-20 lg:py-28 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Built for Real Workflows</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">Seamless PACS integration. Cloud or on-premise. Designed for Indian healthcare infrastructure. Research partners: Max Healthcare | IIT Bombay</p>
        </div>
      </section>

      {/* Work with Us Section */}
      <section className="py-20 lg:py-28 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Work with Us
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Partner with RadAI to deploy next-generation diagnostic AI.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/demo">Request Demo</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              Contact Team
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm text-muted-foreground">
          <p>RadAI © 2025 | Made in India</p>
          <div className="flex gap-4">
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
