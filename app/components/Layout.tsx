import Navigation from "./Navigation";
import { Toaster } from "@/components/ui/sonner";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-secondary mix-blend-screen" />
      </div>
      <div className="relative z-10">
        <Navigation />
        <main>{children}</main>
        <Toaster />
        <footer className="mt-20 border-t border-border/50 bg-card/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {/* Brand */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">RadAI</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced AI diagnostic tools for radiology. Precision at scale.
                </p>
                <p className="text-xs text-muted-foreground/70">
                  Made in India 🇮🇳
                </p>
              </div>
              
              {/* Solutions */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Solutions</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/medaxis" className="text-muted-foreground hover:text-primary transition-colors">MedAxis</a></li>
                  <li><a href="/mammoq" className="text-muted-foreground hover:text-primary transition-colors">MammoQ</a></li>
                  <li><a href="/atrofiq" className="text-muted-foreground hover:text-primary transition-colors">AtrofiQ</a></li>
                </ul>
              </div>
              
              {/* Company */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
                  <li><a href="/evidence" className="text-muted-foreground hover:text-primary transition-colors">Evidence</a></li>
                  <li><a href="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</a></li>
                </ul>
              </div>
              
              {/* Contact */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Get Started</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="/demo" className="text-muted-foreground hover:text-primary transition-colors">Request Demo</a></li>
                  <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
                </ul>
              </div>
            </div>
            
            {/* Bottom Bar */}
            <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
              <p>RadAI © 2025. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="/privacy" className="hover:text-primary transition-colors">Privacy</a>
                <a href="/terms" className="hover:text-primary transition-colors">Terms</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
