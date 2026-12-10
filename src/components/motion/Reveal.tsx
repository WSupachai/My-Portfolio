'use client'
import { motion, type Variants } from 'motion/react'

export const EASE_OUT = [0.22, 1, 0.36, 1] as const

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

const offset = (direction: Direction, distance: number) => {
  switch (direction) {
    case 'up': return { y: distance }
    case 'down': return { y: -distance }
    case 'left': return { x: distance }
    case 'right': return { x: -distance }
    default: return {}
  }
}

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: Direction
  distance?: number
  // true = เล่นทันทีตอนโหลดหน้า (ใช้กับ Hero), false = เล่นเมื่อ scroll มาถึง
  onMount?: boolean
}

// ค่อยๆ fade + เลื่อนเข้ามา เมื่อ scroll มาถึง (เล่นครั้งเดียว)
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  direction = 'up',
  distance = 32,
  onMount = false,
}: RevealProps) {
  const hidden = { opacity: 0, ...offset(direction, distance) }
  const shown = { opacity: 1, x: 0, y: 0 }
  const transition = { duration, delay, ease: EASE_OUT }

  return onMount ? (
    <motion.div className={className} initial={hidden} animate={shown} transition={transition}>
      {children}
    </motion.div>
  ) : (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.2 }}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
}

interface StaggerProps {
  children: React.ReactNode
  className?: string
  stagger?: number
  delay?: number
  onMount?: boolean
}

// กล่องที่ให้ลูก (StaggerItem) โผล่ไล่ทีละตัว
export function Stagger({ children, className, stagger = 0.1, delay = 0, onMount = false }: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      {...(onMount
        ? { animate: 'show' }
        : { whileInView: 'show', viewport: { once: true, amount: 0.2 } })}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  )
}
