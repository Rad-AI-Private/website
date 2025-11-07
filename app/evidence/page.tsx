'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "@/components/ui/animated-text";
import { FileText, Award, FileCheck, ExternalLink, Calendar, BookOpen } from "lucide-react";
import JournalCarousel from "../components/JournalCarousel";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/scroll-animation";

export default function EvidencePage() {
  const publications = [
    {
      title: "MedPromptExtract (Medical Data Extraction Tool): Anonymization and High-Fidelity Automated Data Extraction Using Natural Language Processing and Prompt Engineering",
      journal: "The Journal of Applied Laboratory Medicine",
      date: "29 March 2025",
      link: "https://doi.org/10.1093/jalm/jfaf034",
    },
    {
      title: "M3CoL: Harnessing Shared Relations via Multimodal Mixup Contrastive Learning for Multimodal Classification",
      journal: "arXiv Preprint",
      date: "26 September 2024",
      link: "https://doi.org/10.48550/arXiv.2409.17777",
    },
    {
      title: "SLIM-UAM: Semi-Supervised Learning In Medical Imaging – Uncertainty-Attention Model",
      conference: "IEEE International Symposium on Biomedical Imaging (ISBI)",
      date: "12 May 2025",
      link: "https://ieeexplore.ieee.org/abstract/document/10981171/",
    },
    {
        title: "PRISM: Privacy-Preserving Inter-Site MRI Harmonization via Disentangled Representation Learning",
        conference: "IEEE International Symposium on Biomedical Imaging (ISBI)",
        date: "10 November 2024",
        link: "https://doi.org/10.1109/ISBI60581.2025.10980997"
    },
    {
        title: "MedSAGa: Few-shot Memory Efficient Medical Image Segmentation using Gradient Low-Rank Projection in SAM",
        journal: "arXiv Preprint",
        date: "21 July 2024",
        link: "https://doi.org/10.48550/arXiv.2407.15042"
    },
    {
        title: "Comparative Analysis of Brain Volumetric Measurements Between Contrast-Enhanced and Non-Contrast MRI Images",
        journal: "Neuroscience Letters, Volume 848",
        date: "6 February 2025 (online: 7 Jan 2025)",
        link: "https://doi.org/10.1016/j.neulet.2025.138118"
    },
    {
        title: "Classification of Cutaneous Diseases: A Systematic Study on Real-Time Captured Images Using Deep Learning",
        conference: "International Conference on Pattern Recognition (ICPR 2024)",
        date: "1 December 2024",
        link: "https://doi.org/10.1007/978-3-031-78201-5"
    },
    {
        title: "One Shot GANs for Long Tail Problem in Skin Lesion Dataset Using Novel Content Space Assessment Metric",
        conference: "International Conference on Pattern Recognition (ICPR 2024)",
        date: "30 September 2024",
        link: "https://link.springer.com/chapter/10.1007/978-3-031-88220-3_12#citeas"
    },
    {
        title: "FESS Loss: Feature-Enhanced Spatial Segmentation Loss for Optimizing Medical Image Analysis",
        conference: "IEEE International Symposium on Biomedical Imaging (ISBI 2024)",
        date: "27 May 2024",
        link: "https://doi.org/10.1109/ISBI56570.2024.10635209"
    }
  ];

  const patents = [
    {
      title: "System and Method for Automatically Determining Lower-Limb Alignment from Weight-Bearing Radiographs",
      year: "2025",
    },
  ];

  const awards = [
    {
        title: "DISHA Award for \"Recognized Technologies in Digital Health\"",
        description: "Recognized under the Academic Lab-to-Market initiative by the IITI DRISHTI CPS Foundation, IIT Indore, and was honored by Hon. Dr. Jitendra Singh, Minister of Science & Technology, Government of India.",
    }
  ]

  const heroAnimation = useScrollAnimation(0.3);
  const journalAnimation = useScrollAnimation(0.2);
  const publicationsAnimation = useScrollAnimation(0.2);
  const patentsAnimation = useScrollAnimation(0.2);
  const awardsAnimation = useScrollAnimation(0.2);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            ref={heroAnimation.ref}
            initial="hidden"
            animate={heroAnimation.inView ? "visible" : "hidden"}
            variants={heroAnimation.animationVariants}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground display-1 text-balance">
              Evidence and Recognition
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
              Our commitment to advancing medical imaging through rigorous research, innovation, and clinical validation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journal Carousel Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-background via-muted/20 to-background">
        <motion.div
          ref={journalAnimation.ref}
          initial="hidden"
          animate={journalAnimation.inView ? "visible" : "hidden"}
          variants={journalAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Published in Leading Journals</h2>
            <p className="text-muted-foreground/80 max-w-2xl mx-auto">
              Our research findings have been published in peer-reviewed publications and presented at prestigious conferences
            </p>
          </div>
          <div className="bg-muted/40 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border/50 shadow-lg">
            <JournalCarousel />
          </div>
        </motion.div>
      </section>

      {/* Publications Section */}
      <section className="py-16 md:py-24">
        <motion.div
          ref={publicationsAnimation.ref}
          initial="hidden"
          animate={publicationsAnimation.inView ? "visible" : "hidden"}
          variants={publicationsAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Publications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Peer-reviewed research contributions advancing the field of medical imaging
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publications.map((pub, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group h-full bg-gradient-to-br from-card via-card/95 to-card/90 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 flex flex-col overflow-hidden">
                    <div className="relative h-2 bg-gradient-to-r from-primary via-primary/80 to-secondary"></div>
                    <CardHeader className="p-6 pb-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-lg font-bold leading-tight mb-3 line-clamp-3 group-hover:text-primary transition-colors">
                            {pub.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 flex-grow flex flex-col">
                      <div className="space-y-3 mb-4">
                        <div className="flex items-start gap-2">
                          <BookOpen className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {pub.journal || pub.conference}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                          <p className="text-sm text-muted-foreground">{pub.date}</p>
                        </div>
                      </div>
                      <div className="mt-auto pt-4">
                        <Button
                          asChild
                          variant="outline"
                          className="w-full group/btn border-primary/20 hover:border-primary hover:bg-primary/5"
                        >
                          <a
                            href={pub.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            Read Publication
                            <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Patents Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background via-muted/20 to-background">
        <motion.div
          ref={patentsAnimation.ref}
          initial="hidden"
          animate={patentsAnimation.inView ? "visible" : "hidden"}
          variants={patentsAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <FileCheck className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Patents</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Intellectual property protecting our innovative medical imaging technologies
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 gap-6">
              {patents.map((patent, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="group bg-gradient-to-br from-card via-card/95 to-card/90 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
                      <div className="relative h-2 bg-gradient-to-r from-primary via-primary/80 to-secondary"></div>
                      <CardHeader className="p-8">
                        <div className="flex items-start gap-6">
                          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <FileCheck className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                              {patent.title}
                            </CardTitle>
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-muted-foreground">Year:</span>
                              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                                {patent.year}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Awards Section */}
      <section className="py-16 md:py-24">
        <motion.div
          ref={awardsAnimation.ref}
          initial="hidden"
          animate={awardsAnimation.inView ? "visible" : "hidden"}
          variants={awardsAnimation.animationVariants}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Awards & Recognition</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Honored for excellence in digital health innovation
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 gap-6">
              {awards.map((award, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="group bg-gradient-to-br from-card via-card/95 to-card/90 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
                      <div className="relative h-2 bg-gradient-to-r from-primary via-primary/80 to-secondary"></div>
                      <CardHeader className="p-8">
                        <div className="flex items-start gap-6">
                          <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Award className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                              {award.title}
                            </CardTitle>
                            <p className="text-muted-foreground leading-relaxed">
                              {award.description}
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
