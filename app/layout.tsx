import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import Layout from "./components/Layout"

export const metadata: Metadata = {
  title: "RadAI - AI-Powered Medical Imaging Solutions",
  description:
    "Advanced AI diagnostic tools that enhance radiologist accuracy, reduce interpretation time, and improve patient outcomes across all imaging modalities.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
          `
        }} />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={<div>Loading...</div>}>
          <Layout>{children}</Layout>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
