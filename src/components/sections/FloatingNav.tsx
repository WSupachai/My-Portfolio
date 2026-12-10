'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Inbox, User, HeartHandshake, SlidersHorizontal, SquareUser } from 'lucide-react';

// กำหนด ID ให้ตรงกับหน้า Page.js
const navItems = [
  { id: 'hero', icon: <Inbox size={24} />, label: 'Home' },
  { id: 'about', icon: <User size={24} />, label: 'About' },
  { id: 'skills', icon: <HeartHandshake size={24} />, label: 'Skills' },
  { id: 'projects', icon: <SlidersHorizontal size={24} />, label: 'Projects' },
  { id: 'contact', icon: <SquareUser size={24} />, label: 'Contact' },
];

const FloatingNav = () => {
  const [activeId, setActiveId] = useState('hero');

  // ฟังก์ชันสำหรับคลิกแล้วเลื่อน Smooth Scroll
  const scrollToSection = (id:string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id); // เปลี่ยนสถานะปุ่มทันทีที่คลิก
    }
  };

  // (Optional) Code ส่วนนี้จะทำให้ปุ่มเปลี่ยนสีเอง เวลาเราเลื่อนหน้าจอด้วยมือ
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      
      const scrollPosition = window.scrollY + window.innerHeight / 2; // จุดกึ่งกลางจอ

      for (const section of sections) {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(section.id);
            break;
          }
        }
      }
    };

    handleScroll(); // ตั้งค่าปุ่ม active ให้ตรงกับตำแหน่งปัจจุบันตอนเปิดเมนู
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed bottom-10 left-1/2 z-50"
      style={{ x: '-50%' }}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    >
      <nav className="flex items-center gap-2 rounded-full border border-white/10 bg-surface/90 px-3 py-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md">
        {navItems.map((item) => {
          const isActive = activeId === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'true' : undefined}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 ${
                isActive ? 'text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              {/* วงกลมพื้นหลังที่เลื่อนตามปุ่มที่ active */}
              {isActive && (
                <motion.span
                  layoutId="floating-nav-active"
                  className="absolute inset-0 rounded-full bg-accent shadow-[0_0_15px_rgba(0,255,153,0.45)]"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative">
                {React.cloneElement(item.icon, {
                  size: 20,
                  strokeWidth: isActive ? 2.5 : 2
                })}
              </span>
            </motion.button>
          );
        })}
      </nav>
    </motion.div>
  );
};

export default FloatingNav;