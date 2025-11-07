'use client'

import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

export function AnimatedNumber({ value, trigger = true }: { value: number; trigger?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const hasAnimatedRef = useRef(false)
  
  const springValue = useSpring(motionValue, { 
    duration: 2000, 
    bounce: 0,
    stiffness: 50,
    damping: 30
  })

  useEffect(() => {
    if (trigger && !hasAnimatedRef.current) {
      // Reset to 0 first
      motionValue.set(0)
      hasAnimatedRef.current = true
      
      // Small delay to ensure reset is applied, then animate to target
      const timeoutId = setTimeout(() => {
        motionValue.set(value)
      }, 100)

      return () => clearTimeout(timeoutId)
    } else if (!trigger) {
      // Reset when out of view
      hasAnimatedRef.current = false
      motionValue.set(0)
    }
  }, [motionValue, trigger, value])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        const rounded = Math.round(latest)
        ref.current.textContent = rounded.toString()
      }
    })

    return () => unsubscribe()
  }, [springValue])

  return <span ref={ref}>0</span>
}
