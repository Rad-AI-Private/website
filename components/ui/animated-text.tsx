'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimatedTextProps {
  text: string
  className?: string
  animation?: {
    hidden: { opacity?: number; y?: number }
    visible: { opacity?: number; y?: number }
  }
}

export function AnimatedText({ text, className, animation }: AnimatedTextProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  const defaultAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const textAnimation = animation || defaultAnimation

  return (
    <motion.h1
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ staggerChildren: 0.1 }}
    >
      {text.split(' ').map((word, index) => (
        <motion.span key={index} variants={textAnimation} className="inline-block">
          {word}&nbsp;
        </motion.span>
      ))}
    </motion.h1>
  )
}
