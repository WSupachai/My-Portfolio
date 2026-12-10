'use client'
import FloatingNav from "@/src/components/sections/FloatingNav"

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const MenuContainer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* --- ปุ่มไอคอนมุมซ้ายบน (Fixed Top-Left) --- */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed top-6 left-6 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-surface/80 text-white shadow-lg backdrop-blur-md transition-colors hover:border-accent/60 hover:text-accent"
        aria-label="Toggle Menu"
        aria-expanded={isOpen}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      >
        {/* สลับไอคอน Menu / X แบบหมุน */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* --- แสดง FloatingNav เมื่อ isOpen เป็น true --- */}
      <AnimatePresence>
        {isOpen && <FloatingNav />}
      </AnimatePresence>
    </>
  );
};

export default MenuContainer;
