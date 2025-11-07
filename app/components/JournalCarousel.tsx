"use client"

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"

const journals = [
  {
    name: "The Journal of Applied Laboratory Medicine",
    abbr: "JALM",
    publisher: "AACC",
    url: "https://academic.oup.com/jalm",
    colors: {
      primary: "#1E3A8A",
      secondary: "#3B82F6",
      bg: "#FFFFFF",
    },
    font: "serif",
    style: "classic",
  },
  {
    name: "IEEE International Symposium on Biomedical Imaging",
    abbr: "IEEE ISBI",
    publisher: "IEEE",
    url: "https://ieeexplore.ieee.org/xpl/conhome/1000654/all-proceedings",
    colors: {
      primary: "#00629B",
      secondary: "#FFFFFF",
      bg: "#FFFFFF",
    },
    font: "sans-serif",
    style: "modern",
  },
  {
    name: "Neuroscience Letters",
    abbr: "Neurosci Lett",
    publisher: "Elsevier",
    url: "https://www.journals.elsevier.com/neuroscience-letters",
    colors: {
      primary: "#FF6B35",
      secondary: "#004E89",
      bg: "#FFFFFF",
    },
    font: "sans-serif",
    style: "clean",
  },
  {
    name: "International Conference on Pattern Recognition",
    abbr: "ICPR",
    publisher: "IAPR",
    url: "https://www.icpr2024.org/",
    colors: {
      primary: "#2C3E50",
      secondary: "#3498DB",
      bg: "#FFFFFF",
    },
    font: "sans-serif",
    style: "conference",
  },
]

export function JournalCarousel() {
  // Duplicate journals for seamless loop
  const duplicatedJournals = [...journals, ...journals]

  return (
    <div className="relative w-full overflow-hidden py-8">
      {/* Gradient fade on edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background via-background/50 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background via-background/50 to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex">
        <motion.div
          className="flex gap-6"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {duplicatedJournals.map((journal, index) => (
            <Link
              key={`journal-${index}`}
              href={journal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 group"
            >
              <div
                className="relative px-6 py-4 rounded-lg shadow-lg border-2 hover:shadow-xl transition-all duration-300 w-[320px] h-[140px] flex flex-col items-center justify-center"
                style={{
                  backgroundColor: journal.colors.bg,
                  borderColor: journal.colors.primary,
                }}
              >
                {/* JALM Styling */}
                {journal.style === "classic" && (
                  <div className="w-full">
                    <div className="text-center mb-3">
                      <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: journal.colors.secondary }}>
                        {journal.publisher}
                      </p>
                      <h3 className="text-2xl font-bold" style={{ color: journal.colors.primary, fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                        {journal.abbr}
                      </h3>
                      <p className="text-[10px] mt-1 px-2 leading-tight" style={{ color: journal.colors.primary }}>
                        {journal.name}
                      </p>
                    </div>
                    <div className="h-0.5 w-full mb-2" style={{ backgroundColor: journal.colors.secondary }}></div>
                    <p className="text-[9px] text-center" style={{ color: "#666" }}>
                      Peer-Reviewed Journal
                    </p>
                  </div>
                )}

                {/* IEEE ISBI Styling */}
                {journal.style === "modern" && (
                  <div className="w-full">
                    <div className="flex items-center justify-center mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 rounded" style={{ backgroundColor: journal.colors.primary }}></div>
                        <div>
                          <h3 className="text-xl font-bold uppercase tracking-tight" style={{ color: journal.colors.primary, fontFamily: "'Arial', 'Helvetica', sans-serif" }}>
                            {journal.abbr}
                          </h3>
                          <p className="text-[9px] uppercase tracking-wider" style={{ color: "#333" }}>
                            {journal.publisher}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-center px-2 leading-tight" style={{ color: "#666" }}>
                      International Symposium
                    </p>
                  </div>
                )}

                {/* Neuroscience Letters Styling */}
                {journal.style === "clean" && (
                  <div className="w-full">
                    <div className="text-center mb-3">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-1 h-8 rounded-full" style={{ backgroundColor: journal.colors.secondary }}></div>
                        <h3 className="text-lg font-bold leading-tight" style={{ color: journal.colors.primary, fontFamily: "'Arial', 'Helvetica', sans-serif" }}>
                          {journal.abbr}
                        </h3>
                      </div>
                      <p className="text-[10px] uppercase tracking-wide mb-1" style={{ color: journal.colors.secondary }}>
                        {journal.publisher}
                      </p>
                      <p className="text-[9px] px-2 leading-tight" style={{ color: "#666" }}>
                        {journal.name}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: journal.colors.primary }}></div>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: journal.colors.secondary }}></div>
                    </div>
                  </div>
                )}

                {/* ICPR Conference Styling */}
                {journal.style === "conference" && (
                  <div className="w-full">
                    <div className="text-center mb-3">
                      <h3 className="text-2xl font-bold mb-1" style={{ color: journal.colors.primary, fontFamily: "'Arial', 'Helvetica', sans-serif" }}>
                        {journal.abbr}
                      </h3>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="h-0.5 w-4" style={{ backgroundColor: journal.colors.primary }}></div>
                        <p className="text-[9px] uppercase tracking-widest" style={{ color: journal.colors.secondary }}>
                          {journal.publisher}
                        </p>
                        <div className="h-0.5 w-4" style={{ backgroundColor: journal.colors.secondary }}></div>
                      </div>
                      <p className="text-[9px] px-2 leading-tight" style={{ color: "#666" }}>
                        {journal.name}
                      </p>
                    </div>
                    <p className="text-[9px] text-center italic" style={{ color: "#666" }}>
                      International Conference
                    </p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default JournalCarousel

