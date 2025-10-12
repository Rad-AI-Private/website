import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Evidence and Recognition
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Our commitment to advancing medical imaging through rigorous research, innovation, and clinical validation.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Publications</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publications.map((pub, index) => (
            <Card key={index} className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80 flex flex-col">
              <CardHeader>
                <CardTitle>{pub.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">
                  {pub.journal || pub.conference}
                </p>
                <p className="text-muted-foreground">Date: {pub.date}</p>
              </CardContent>
              <div className="p-6 pt-0">
                <Button asChild>
                  <a href={pub.link} target="_blank" rel="noopener noreferrer">
                    Read More
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Patents</h2>
        <div className="max-w-2xl mx-auto grid gap-4">
            {patents.map((patent, index) => (
                <Card key={index} className="bg-card/50 border-border/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>{patent.title}</CardTitle>
                        <p className="text-sm text-muted-foreground pt-2">Year: <span className="font-semibold text-primary">{patent.year}</span></p>
                    </CardHeader>
                </Card>
            ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Awards</h2>
        <div className="max-w-2xl mx-auto">
            {awards.map((award, index) => (
                <Card key={index} className="bg-card/50 border-border/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
                    <CardHeader>
                        <CardTitle>{award.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{award.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </section>
    </div>
  );
}
