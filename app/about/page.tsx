"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Target, Globe, Users, Award, CheckCircle, Brain, UserCircle, Building } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering radiologists and healthcare providers with subspecialty-level diagnostic expertise worldwide.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                The demand for imaging is growing globally, yet the availability of trained radiologists — especially subspecialists — cannot keep pace. Healthcare providers face increasing pressure to deliver accurate, timely diagnoses despite these constraints.
              </p>
              <p className="text-lg text-muted-foreground">
                At RadAI, we are building clinically validated AI solutions that support radiologists and hospitals in improving diagnostic accuracy, efficiency, and workflow integration. Our tools are trained on diverse datasets, stress-tested in real-world clinical environments, and designed to work seamlessly with existing radiology systems.
              </p>
            </div>
            <div className="space-y-8">
              <Card className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
                <CardHeader className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 border-2 border-primary/20">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Our Vision</CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <p className="text-muted-foreground">
                    To be the preferred AI partner for radiologists, hospitals, and diagnostic centers worldwide — delivering reliable subspecialty-level decision support and smarter imaging workflows.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The principles that guide everything we do at RadAI
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Brain className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Innovation with Purpose</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Every product we build is developed in close collaboration with radiologists and healthcare institutions to address real clinical needs.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Clinical Excellence</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Our AI systems undergo rigorous validation against expert interpretation and international benchmarks, ensuring safe, reliable, and regulatory-ready deployment.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <Globe className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Scalable Impact</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  We design solutions that adapt to diverse healthcare settings worldwide — from high-volume tertiary hospitals to resource-limited clinics.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50 backdrop-blur-sm text-center transition-all hover:border-primary/50 hover:bg-card/80">
              <CardHeader className="p-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-primary/20">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">Transparency & Trust</CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-muted-foreground">
                  Our explainable AI augments radiologists’ judgment, strengthening clinical decision-making while preserving the essential human element in medicine.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Sections */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Meet the Team</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">The visionaries, experts, and engineers behind RadAI</p>
          </div>

          <h3 className="text-3xl font-bold text-center mb-12 text-primary">Founding Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/BA.jpg" alt="Dr. Bharat Aggarwal" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Dr. Bharat Aggarwal</CardTitle>
                <CardDescription className="text-primary font-medium">Co-Founder</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/KJ.jpeg" alt="Dr. Kshitij Jadhav" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Dr. Kshitij Jadhav</CardTitle>
                <CardDescription className="text-primary font-medium">Co-Founder</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/AA.jpeg" alt="Mr. Aniket Aman" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Mr. Aniket Aman</CardTitle>
                <CardDescription className="text-primary font-medium">Co-Founder</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <h3 className="text-3xl font-bold text-center mb-12 text-primary">Medical Advisory Board</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/AS.png" alt="Dr. Amit Kumar Sahu" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Dr. Amit Kumar Sahu</CardTitle>
                <CardDescription className="text-muted-foreground">Head of Department- Radiology, Max Smart Super Speciality Hospital, Saket, Delhi</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/RB.jpeg" alt="Dr. Richa Bansal" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Dr. Richa Bansal</CardTitle>
                <CardDescription className="text-muted-foreground">Principal Consultant, Max Super Speciality Hospital, Saket, Delhi</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/KS.png" alt="Dr. Kanika Sekhri Sethi" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Dr. Kanika Sekhri Sethi</CardTitle>
                <CardDescription className="text-muted-foreground">Head of Department- Radiology, Max Super Speciality Hospital, Dwarka, Delhi</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <h3 className="text-3xl font-bold text-center mb-12 text-primary">Key Players</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/AY.jpeg" alt="Anshul Kumar Yadav" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Anshul Kumar Yadav</CardTitle>
                <CardDescription className="text-muted-foreground">ML Engineer</CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-transparent border-none text-center">
              <CardHeader>
                <Image src="/images/SS.jpeg" alt="Sadaf Siddiqui" width={150} height={150} className="mx-auto mb-4" />
                <CardTitle className="text-2xl">Sadaf Siddiqui</CardTitle>
                <CardDescription className="text-muted-foreground">Full Stack Developer</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Collaborations */}
      <section className="py-20 lg:py-32 bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Collaborations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Image src="/images/max.png" alt="Max Healthcare" width={150} height={150} />
              <span className="text-2xl font-semibold">Max Healthcare</span>
            </div>
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Image src="/images/IIT.jpeg" alt="KCDH, IIT Bombay" width={150} height={150} />
              <span className="text-2xl font-semibold">KCDH, IIT Bombay</span>
            </div>
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Building className="w-16 h-16 text-primary" />
              <span className="text-2xl font-semibold">Columbia University</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Us in Transforming Healthcare</h2>
          <p className="text-lg max-w-2xl mx-auto mb-10 text-primary-foreground/80">
            Whether you're a healthcare provider, researcher, or technology partner, we'd love to explore how we can work together.
          </p>
          <div className="flex justify-center gap-6">
            <Button size="xl" variant="secondary" asChild>
              <a href="/careers">Join Our Team</a>
            </Button>
            <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
