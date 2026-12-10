'use client'
import Image from 'next/image'
import { motion } from 'motion/react'
import { EASE_OUT } from '@/src/components/motion/Reveal'

// ฝั่งขวาของ Hero: รูปโปรไฟล์ + ตัวหนังสือ MARK + กรอบตกแต่ง
export default function HeroVisual() {
  return (
    <div className="hidden md:flex w-full md:w-[45%] relative min-h-[500px] items-end justify-end overflow-visible">
      {/* ชื่อด้านหลัง (Background Text) */}
      <motion.div
        className="absolute top-1/2 right-10 -translate-y-1/2 z-0 select-none"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.4, ease: EASE_OUT }}
      >
        <h2
          className="font-heading text-[200px] font-black leading-none text-accent opacity-5"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          MARK
        </h2>
      </motion.div>

      {/* แสงเรืองหลังรูป: ค่อยๆ หายใจเข้าออก */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 right-24 w-[380px] h-[380px] rounded-full bg-accent blur-[110px] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.08, 0.16, 0.08], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />

      {/* กรอบสี่เหลี่ยมตกแต่ง (Cyber Frame): วาดเข้ามาจากมุม */}
      <motion.div
        className="absolute top-20 right-10 w-20 h-20 border-t-2 border-r-2 border-accent/50"
        initial={{ opacity: 0, x: 20, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: EASE_OUT }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-20 h-20 border-b-2 border-l-2 border-accent/50"
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: EASE_OUT }}
      />

      {/* Image: เลื่อนขึ้นมาจากด้านล่าง */}
      <motion.div
        className="relative z-10 w-full h-[90%] max-w-[600px] md:mr-[-50px]"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease: EASE_OUT }}
      >
        <Image
          src="/MARKHEROs.png"
          alt="Profile"
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-contain object-bottom drop-shadow-[0_0_20px_rgba(0,255,153,0.15)] grayscale-[20%] contrast-110 hover:grayscale-0 transition-[filter] duration-500
            [mask-image:linear-gradient(to_top,transparent_0%,black_20%)]"
          priority
        />
      </motion.div>
    </div>
  )
}
