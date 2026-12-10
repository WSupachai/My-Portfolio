'use client'
import { motion, useScroll, useSpring } from 'motion/react'

// แถบความคืบหน้าการ scroll ด้านบนจอ
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent shadow-[0_0_10px_rgba(0,255,153,0.6)]"
      style={{ scaleX }}
    />
  )
}
