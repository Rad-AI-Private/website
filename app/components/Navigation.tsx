"use client"

import { Button } from "@/components/ui/button"
import { Brain } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-foreground">RadAI</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/ai-copilot" 
              className={`transition-colors ${
                isActive("/ai-copilot") 
                  ? "text-accent font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              AI Copilot
            </Link>
            <Link 
              href="/evidence" 
              className={`transition-colors ${
                isActive("/evidence") 
                  ? "text-accent font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Evidence
            </Link>
            <Link 
              href="/insights" 
              className={`transition-colors ${
                isActive("/insights") 
                  ? "text-accent font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Insights
            </Link>
            <Link 
              href="/events" 
              className={`transition-colors ${
                isActive("/events") 
                  ? "text-accent font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Events
            </Link>
            <Link 
              href="/careers" 
              className={`transition-colors ${
                isActive("/careers") 
                  ? "text-accent font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Careers
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                isActive("/about") 
                  ? "text-accent font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              About
            </Link>
            <Button variant="outline" size="sm" asChild>
              <Link href="/demo">Get a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

