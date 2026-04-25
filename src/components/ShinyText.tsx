'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface ShinyTextProps {
  text: string
  baseColor?: string
  shineColor?: string
  animationDuration?: number
  gradientSpread?: number
  className?: string
}

export default function ShinyText({
  text,
  baseColor = '#64CEFB',
  shineColor = '#ffffff',
  animationDuration = 3,
  gradientSpread = 100,
  className = '',
}: ShinyTextProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return <span className={className}>{text}</span>
  }

  // Create gradient that sweeps from left to right
  const gradientWidth = gradientSpread // percentage
  const gradient = `linear-gradient(
    100deg,
    ${baseColor} 0%,
    ${baseColor} ${50 - gradientWidth/2}%,
    ${shineColor} 50%,
    ${baseColor} ${50 + gradientWidth/2}%,
    ${baseColor} 100%
  )`

  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: gradient,
        backgroundSize: '200% auto',
      }}
      animate={{
        backgroundPosition: ['0% center', '200% center'],
      }}
      transition={{
        duration: animationDuration,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {text}
    </motion.span>
  )
}
