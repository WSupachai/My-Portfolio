'use client'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

// ตัวเลขนับขึ้นจาก 0 ถึง value เมื่อเห็นบนจอ
export default function CountUp({
  value,
  duration = 1.6,
  delay = 0,
  className,
}: {
  value: number
  duration?: number
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduceMotion) {
      node.textContent = String(value)
      return
    }
    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = String(Math.round(latest))
      },
    })
    return () => controls.stop()
  }, [inView, value, duration, delay, reduceMotion])

  // render ค่าจริงไว้ก่อน (SEO / ไม่มี JS) แล้วค่อยนับใหม่ตอนเห็น
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}
