'use client'
import { useEffect, useState } from "react"
import { AnimatePresence, motion, type Variants } from 'motion/react'
import { Layout, Server, Database, Boxes, Layers, Network, PackageOpen } from 'lucide-react';
import SkillIcon from '@/src/components/ui/SkillIcon'
import { Reveal, EASE_OUT } from '@/src/components/motion/Reveal'

type Skill = {
    id: number
    name: string
    category: string
    proficiency: number
}

// ต้องตรงกับหมวดหมู่ในฟอร์ม admin (AddSkills / EditSkill)
const CATEGORIES = [
    { id: 'Frontend', icon: <Layout size={20} /> },
    { id: 'Backend', icon: <Server size={20} /> },
    { id: 'Database', icon: <Database size={20} /> },
    { id: 'DevOps', icon: <Boxes size={20} /> },
    { id: 'Framework', icon: <Layers size={20} /> },
    { id: 'ORM', icon: <Network size={20} /> },
] as const

type Category = typeof CATEGORIES[number]['id']

const gridVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
}

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
}

const SkillsByCategory = () => {
    const [currentTab, setCurrentTab] = useState<Category>('Frontend')
    // เก็บผลของแต่ละหมวดไว้ ไม่ต้องโหลดซ้ำเมื่อกลับมา tab เดิม
    // null = โหลดไม่สำเร็จ
    const [skillsByCategory, setSkillsByCategory] = useState<Partial<Record<Category, Skill[] | null>>>({})

    const skills = skillsByCategory[currentTab]
    const isLoading = skills === undefined

    useEffect(() => {
        if (skillsByCategory[currentTab] !== undefined) return
        let cancelled = false

        const loadSkills = async () => {
            let result: Skill[] | null = null
            try {
                const res = await fetch(`/api/skills?category=${encodeURIComponent(currentTab)}`)
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                const data = await res.json()
                // ถ้า API ตอบไม่ใช่ Array (เช่น error) ให้เป็นรายการว่าง ไม่ให้ .map() พัง
                result = Array.isArray(data) ? data : []
            } catch (error) {
                console.error('Error fetching skills:', error)
            }
            if (!cancelled) {
                setSkillsByCategory((prev) => ({ ...prev, [currentTab]: result }))
            }
        }

        loadSkills()
        return () => { cancelled = true }
    }, [currentTab, skillsByCategory])

    return (
        <div className="p-4 md:px-12 relative max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-4">
                    <Reveal>
                        <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-6 leading-tight text-center lg:text-left">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent">
                                Why hire me?
                            </span>
                        </h2>

                        <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-center lg:text-left text-base md:text-lg leading-relaxed">
                            Constantly learning, constantly creating.
                            <br className="hidden md:block" />
                            These are the <span className="text-accent font-medium">technologies</span> I use to bring ideas to life.
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-3" role="tablist" aria-label="Skill categories">
                        {CATEGORIES.map((category, index) => (
                            <Reveal key={category.id} delay={0.05 * index} distance={16} direction="left">
                                <NavButton
                                    label={category.id}
                                    icon={category.icon}
                                    active={currentTab === category.id}
                                    onClick={() => setCurrentTab(category.id)}
                                />
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <Reveal delay={0.15} className="lg:col-span-8">
                    <div className="bg-surface-2 p-6 md:p-8 rounded-2xl border border-gray-800 min-h-[500px]">
                        <div className="flex items-baseline justify-between border-b border-gray-700 pb-4 mb-6">
                            <h3 className="font-heading text-3xl font-bold">Technical Skills</h3>
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentTab}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.2 }}
                                    className="font-mono text-sm text-accent"
                                >
                                    {currentTab}
                                </motion.span>
                            </AnimatePresence>
                        </div>

                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <SkeletonGrid key="loading" />
                            ) : skills === null ? (
                                <ErrorState
                                    key={`error-${currentTab}`}
                                    onRetry={() => setSkillsByCategory((prev) => ({ ...prev, [currentTab]: undefined }))}
                                />
                            ) : skills.length === 0 ? (
                                <EmptyState key={`empty-${currentTab}`} category={currentTab} />
                            ) : (
                                <motion.div
                                    key={currentTab}
                                    className="grid grid-cols-2 md:grid-cols-3 gap-4"
                                    variants={gridVariants}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                >
                                    {skills.map((skill) => (
                                        <SkillCard key={skill.id} skill={skill} />
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </Reveal>
            </div>
        </div>
    )
}
export default SkillsByCategory

const SkillCard = ({ skill }: { skill: Skill }) => {
    const proficiency = Math.min(100, Math.max(0, skill.proficiency ?? 0))

    return (
        <motion.div
            variants={cardVariants}
            whileHover={{ y: -4 }}
            // เพิ่ม cursor-pointer เพื่อให้ในมือถือรู้ว่ากดได้
            className="group relative cursor-pointer bg-surface p-5 md:p-6 rounded-2xl border border-gray-800 hover:border-accent transition-colors duration-300 hover:shadow-[0_4px_20px_-10px_rgba(0,255,153,0.4)]"
        >
            <div className="flex justify-center md:justify-between items-center md:items-start gap-4">
                {/* Desktop: ชื่อ + หมวด */}
                <div className="hidden md:flex flex-col gap-2 flex-1 min-w-0">
                    <h4 className="font-bold text-xl text-white group-hover:text-accent transition-colors duration-300 truncate">
                        {skill.name}
                    </h4>
                    <span className="font-mono text-xs text-gray-500">
                        {proficiency}%
                    </span>
                </div>

                <div className="shrink-0 p-3 rounded-xl group-hover:bg-accent/10 transition-colors duration-300">
                    <SkillIcon
                        name={skill.name}
                        className="text-4xl text-gray-500 group-hover:text-accent transition-colors duration-300 block"
                    />
                </div>
            </div>

            {/* หลอดความชำนาญ: วิ่งจาก 0 ถึงค่าจริง */}
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/5" aria-hidden="true">
                <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent/60 to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${proficiency}%` }}
                    transition={{ duration: 1, delay: 0.25, ease: EASE_OUT }}
                />
            </div>

            {/* Mobile Tooltip: แสดงชื่อเมื่อแตะ */}
            <div className="md:hidden absolute inset-x-0 bottom-6 flex justify-center opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span className="bg-black/80 backdrop-blur-md text-accent text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-accent/20">
                    {skill.name}
                </span>
            </div>
        </motion.div>
    )
}

const SkeletonGrid = () => (
    <motion.div
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
        aria-label="Loading skills"
    >
        {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-[118px] rounded-2xl border border-gray-800 bg-surface animate-pulse" />
        ))}
    </motion.div>
)

const EmptyState = ({ category }: { category: string }) => (
    <motion.div
        className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
    >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 text-accent">
            <PackageOpen size={28} />
        </div>
        <div>
            <p className="font-heading text-lg font-semibold text-white">No {category} skills yet</p>
            <p className="mt-1 text-sm text-gray-500">Check back soon. This list is updated regularly.</p>
        </div>
    </motion.div>
)

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
    <motion.div
        className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-center"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        role="alert"
    >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-red-400/20 bg-red-400/5 text-red-400">
            <PackageOpen size={28} />
        </div>
        <div>
            <p className="font-heading text-lg font-semibold text-white">Couldn&apos;t load skills</p>
            <p className="mt-1 text-sm text-gray-500">Please try again in a moment.</p>
        </div>
        <motion.button
            onClick={onRetry}
            whileTap={{ scale: 0.95 }}
            className="rounded-full border border-accent/40 px-5 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-black"
        >
            Try again
        </motion.button>
    </motion.div>
)

interface NavButtonProps {
    active: boolean;          // สถานะว่าถูกเลือกอยู่หรือไม่
    onClick: () => void;      // ฟังก์ชันสำหรับกดปุ่ม
    label: string;            // ข้อความบนปุ่ม
    icon: React.ReactNode;    // ไอคอน
}

const NavButton = ({ active, onClick, label, icon }: NavButtonProps) => (
    <motion.button
        role="tab"
        aria-selected={active}
        onClick={onClick}
        whileTap={{ scale: 0.97 }}
        className={`relative w-full text-left px-5 py-4 rounded-xl flex items-center gap-4 transition-colors duration-300
            ${active ? 'text-black font-bold' : 'bg-surface-2 text-gray-400 hover:bg-surface-3 hover:text-white'}`}
    >
        {/* พื้นหลังที่เลื่อนตาม tab ที่เลือก */}
        {active && (
            <motion.span
                layoutId="skills-tab"
                className="absolute inset-0 rounded-xl bg-accent shadow-[0_0_15px_rgba(0,255,153,0.3)]"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
            />
        )}
        <span className="relative flex items-center gap-4">
            {icon}
            {label}
        </span>
    </motion.button>
);
