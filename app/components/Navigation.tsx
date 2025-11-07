"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Brain, Grid3x3, FileText, Users, PlayCircle } from "lucide-react"
import { NavBar } from "./NavBar"

export default function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { name: "Home", url: "/", icon: Brain },
    { name: "Solutions", url: "/#solutions", icon: Grid3x3 },
    { name: "Evidence", url: "/evidence", icon: FileText },
    { name: "About", url: "/about", icon: Users },
    { name: "Demo", url: "/demo", icon: PlayCircle },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/50 supports-[backdrop-filter]:bg-background/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <span className="text-2xl font-bold tracking-tight text-foreground">RadAI</span>
              <span className="ml-2 h-2 w-2 rounded-full bg-primary/70 shadow-medical hidden sm:inline-block" />
            </Link>
          </div>

          {/* Desktop NavBar */}
          <div className="hidden md:flex items-center">
            <NavBar items={navItems} />
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="border-border/60">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-border/50">
                <div className="mt-10 flex flex-col space-y-6">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.url || (item.url !== "/" && pathname.startsWith(item.url))
                    
                    const handleMobileClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                      // Handle smooth scroll for Solutions link
                      if (item.url === "/#solutions") {
                        if (pathname === "/") {
                          // Already on home page, scroll smoothly
                          e.preventDefault()
                          const element = document.getElementById("solutions")
                          if (element) {
                            element.scrollIntoView({ behavior: "smooth", block: "start" })
                          }
                        }
                        // If not on home page, let Link handle navigation normally
                      }
                    }
                    
                    return (
                      <Link
                        key={item.name}
                        href={item.url}
                        onClick={handleMobileClick}
                        className={`flex items-center gap-3 font-medium ${isActive ? "text-primary" : "text-foreground"}`}
                      >
                        <Icon size={20} />
                        <span>{item.name}</span>
                      </Link>
                    )
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
