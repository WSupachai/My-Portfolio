'use client'
import { MotionConfig } from 'motion/react'

// reducedMotion="user": ถ้าผู้ใช้ตั้ง "ลดการเคลื่อนไหว" ในเครื่อง
// motion จะปิดการเลื่อน/ย่อขยาย เหลือแค่ fade
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
