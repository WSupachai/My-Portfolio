'use client'
import { useState } from "react"
import { AnimatePresence, motion } from 'motion/react'
import { Briefcase, GraduationCap } from 'lucide-react';
import { Reveal, EASE_OUT } from '@/src/components/motion/Reveal'

type Tab = 'experience' | 'education'

const experience = [
    {
        year: "2023-Present",
        role: "Programmer",
        institution: "Better World Green Public Company Limited",
        desc: "VB.NET and C# Developer building web applications with .NET MVC."
    },
    {
        year: "2023",
        role: "Web Developer",
        institution: "NEXILAR CO., LTD",
        desc: "Frontend Developer building web applications with Next.js."
    }
]

const education = [
    {
        year: "2019 - 2022",
        role: "B.Eng. (Computer Engineering)",
        institution: "University of Phayao",
        desc: "Major in Computer Engineering"
    }
]

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'experience', label: 'Experience', icon: <Briefcase size={18} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={18} /> },
]

const MyJourney = () => {
    const [activeTab, setActiveTab] = useState<Tab>('experience');
    const items = activeTab === 'experience' ? experience : education

    return (
        <section className="mt-20">
            <Reveal className="flex flex-col md:flex-row items-center mb-10 gap-6">
                <h2 className="font-heading text-3xl font-bold border-l-4 border-accent pl-4">
                    My Journey
                </h2>
                <div className="flex bg-surface-2 p-1 rounded-full" role="tablist">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id
                        return (
                            <button
                                key={tab.id}
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative flex items-center gap-2 px-6 py-2 rounded-full transition-colors duration-300 ${isActive
                                    ? 'text-black font-bold'
                                    : 'text-white hover:text-accent'
                                    }`}
                            >
                                {/* พื้นหลังสีเขียวที่เลื่อนไปมาระหว่าง tab */}
                                {isActive && (
                                    <motion.span
                                        layoutId="journey-tab"
                                        className="absolute inset-0 rounded-full bg-accent"
                                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                                    />
                                )}
                                <span className="relative flex items-center gap-2">{tab.icon} {tab.label}</span>
                            </button>
                        )
                    })}
                </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout" initial={false}>
                    {items.map((item, index) => (
                        <motion.div
                            key={`${activeTab}-${item.role}`}
                            layout
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: EASE_OUT }}
                            whileHover={{ y: -6 }}
                            className="bg-surface-2 p-6 rounded-xl border border-transparent hover:border-accent/30 hover:bg-[#2e2e36] hover:shadow-[0_10px_30px_-15px_rgba(0,255,153,0.35)] transition-colors duration-300 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-2 h-2 bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <span className="text-accent font-mono text-sm font-bold mb-2 block">
                                {item.year}
                            </span>
                            <h3 className="text-xl font-bold mb-1 text-white group-hover:text-accent transition-colors">
                                {item.role}
                            </h3>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                                <p className="text-gray-400 text-sm">{item.institution}</p>
                            </div>
                            <p className="text-white/60 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    )
}
export default MyJourney
