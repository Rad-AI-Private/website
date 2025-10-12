"use client"

import { Button } from "@/components/ui/button"
import { Brain } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">RadAI</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/ai-copilot"
              className={`transition-colors font-medium ${
                isActive("/ai-copilot")
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              AI Copilot
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`transition-colors font-medium ${
                  pathname.startsWith("/solutions")
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                Products
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href="/medaxis">MedAxis</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/mammoq">MammoQ</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/atrofiq">AtrofiQ</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link
              href="/about"
              className={`transition-colors font-medium ${
                isActive("/about")
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              About
            </Link>
            <Link
              href="/evidence"
              className={`transition-colors font-medium ${
                isActive("/evidence")
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              Evidence
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Button asChild>
              <Link href="/demo">Request a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
