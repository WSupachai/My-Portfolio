'use client'
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, type Variants } from 'motion/react';
import { Github, ArrowUpRight, ChevronLeft, ChevronRight, FolderOpen } from 'lucide-react';
import { Reveal, EASE_OUT } from '@/src/components/motion/Reveal';

interface Project {
    id: number;
    title: string;
    description: string | null;
    techStack: string[];
    liveUrl: string | null;
    imageUrl: string | null;
    githubUrl: string | null;
}

// direction: 1 = ถัดไป (เลื่อนจากขวา), -1 = ก่อนหน้า (เลื่อนจากซ้าย)
const textVariants: Variants = {
    enter: (direction: number) => ({ opacity: 0, x: direction * 40 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE_OUT } },
    exit: (direction: number) => ({ opacity: 0, x: direction * -40, transition: { duration: 0.25 } }),
};

const imageVariants: Variants = {
    enter: (direction: number) => ({ opacity: 0, x: direction * 60, scale: 0.96 }),
    center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease: EASE_OUT } },
    exit: (direction: number) => ({ opacity: 0, x: direction * -60, scale: 0.96, transition: { duration: 0.3 } }),
};

const ProjectShowcase = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [[currentIndex, direction], setPage] = useState<[number, number]>([0, 0]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await fetch('/api/projects');
                if (!res.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await res.json();
                setProjects(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Error fetching projects:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    // เปลี่ยนโปรเจกต์ (วนลูปกลับมาเริ่มใหม่ได้)
    const paginate = (step: number) => {
        setPage(([index]) => [(index + step + projects.length) % projects.length, step]);
    };

    if (loading) {
        return <ProjectSkeleton />;
    }

    if (projects.length === 0) {
        return <ProjectEmptyState />;
    }

    const currentProject = projects[currentIndex];

    return (
        <Reveal className="w-full max-w-6xl">
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* --- Left Content Section --- */}
                <div className="relative min-h-[420px]">
                    <AnimatePresence mode="wait" custom={direction} initial={false}>
                        <motion.div
                            key={currentProject.id}
                            custom={direction}
                            variants={textVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="space-y-6"
                        >
                            {/* Number: ใช้ Index + 1 และเติม 0 ข้างหน้า */}
                            <h2
                                className="font-heading text-8xl font-bold text-transparent select-none"
                                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}
                            >
                                {String(currentIndex + 1).padStart(2, '0')}
                            </h2>

                            <h3 className="font-heading text-4xl font-bold tracking-wide">
                                {currentProject.title}
                            </h3>

                            {currentProject.description && (
                                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                                    {currentProject.description}
                                </p>
                            )}

                            {/* Tech stack เป็น chip */}
                            <div className="flex flex-wrap gap-2">
                                {(currentProject.techStack ?? []).map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-sm text-accent"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="h-px w-full bg-gray-800 my-8"></div>

                            <div className="flex gap-4">
                                {currentProject.liveUrl && (
                                    <ProjectLink href={currentProject.liveUrl} label="Live demo">
                                        <ArrowUpRight className="w-6 h-6" />
                                    </ProjectLink>
                                )}
                                {currentProject.githubUrl && (
                                    <ProjectLink href={currentProject.githubUrl} label="Source code on GitHub">
                                        <Github className="w-6 h-6" />
                                    </ProjectLink>
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* --- Right Image Section --- */}
                <div className="relative isolate w-full max-w-2xl mx-auto lg:mx-0">
                    {/* กรอบตกแต่งด้านหลัง (สีหลักของเว็บ) */}
                    <div className="absolute inset-0 border border-accent/40 bg-accent/5 transform translate-x-2 translate-y-2 lg:translate-x-4 lg:translate-y-4 -z-10 rounded-2xl"></div>

                    <div className="relative rounded-2xl shadow-2xl overflow-hidden bg-surface border border-white/10 group aspect-video sm:h-[350px] lg:h-[400px] lg:aspect-auto">
                        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                            <motion.div
                                key={currentProject.id}
                                custom={direction}
                                variants={imageVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="absolute inset-0"
                            >
                                {currentProject.imageUrl ? (
                                    <Image
                                        src={currentProject.imageUrl}
                                        alt={currentProject.title}
                                        fill
                                        sizes="(min-width: 1024px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-2 to-surface">
                                        <span className="font-heading text-3xl font-bold text-white/20">{currentProject.title}</span>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        {/* Overlay เงาไล่สีด้านล่างเพื่อให้ดูมีมิติ */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </div>

                    {/* Controls: ปุ่มเลื่อน + จุดบอกตำแหน่ง */}
                    <div className="flex justify-between items-center mt-6">
                        <div className="flex gap-2" aria-hidden="true">
                            {projects.map((project, index) => (
                                <motion.span
                                    key={project.id}
                                    className="h-1.5 rounded-full bg-accent"
                                    animate={{ width: index === currentIndex ? 28 : 8, opacity: index === currentIndex ? 1 : 0.3 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                />
                            ))}
                        </div>

                        {projects.length > 1 && (
                            <div className="flex gap-3">
                                <motion.button
                                    onClick={() => paginate(-1)}
                                    whileHover={{ scale: 1.1, x: -2 }}
                                    whileTap={{ scale: 0.92 }}
                                    className="w-12 h-12 bg-surface border border-accent/30 rounded-full flex items-center justify-center text-accent hover:bg-accent hover:text-black hover:shadow-[0_0_15px_rgba(0,255,153,0.5)] transition-colors duration-300"
                                    aria-label="Previous project"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </motion.button>

                                <motion.button
                                    onClick={() => paginate(1)}
                                    whileHover={{ scale: 1.1, x: 2 }}
                                    whileTap={{ scale: 0.92 }}
                                    className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-black shadow-lg hover:shadow-[0_0_20px_rgba(0,255,153,0.6)] transition-shadow duration-300"
                                    aria-label="Next project"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </motion.button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Reveal>
    )
};
export default ProjectShowcase

const ProjectLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
    <motion.a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.92 }}
        className="w-14 h-14 rounded-full bg-surface-3 text-white flex items-center justify-center hover:bg-accent hover:text-black hover:shadow-[0_0_20px_rgba(0,255,153,0.45)] transition-colors duration-300"
    >
        {children}
    </motion.a>
);

const ProjectSkeleton = () => (
    <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" aria-label="Loading projects">
        <div className="space-y-6">
            <div className="h-20 w-28 rounded-lg bg-surface animate-pulse" />
            <div className="h-10 w-2/3 rounded-lg bg-surface animate-pulse" />
            <div className="h-24 w-full max-w-md rounded-lg bg-surface animate-pulse" />
        </div>
        <div className="aspect-video lg:h-[400px] lg:aspect-auto rounded-2xl bg-surface animate-pulse" />
    </div>
);

const ProjectEmptyState = () => (
    <Reveal className="w-full max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface px-8 py-16 text-center">
            <div aria-hidden="true" className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/20 blur-[90px]" />
            <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 text-accent">
                <FolderOpen size={28} />
            </div>
            <h2 className="relative font-heading text-3xl font-bold">Projects are on the way</h2>
            <p className="relative mx-auto mt-3 max-w-md text-gray-400">
                I&apos;m preparing case studies of my recent work. In the meantime, you can browse my code on GitHub.
            </p>
            <motion.a
                href="https://github.com/WSupachai"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-accent px-6 py-3 font-semibold text-accent transition-colors hover:bg-accent hover:text-black"
            >
                <Github size={18} /> Visit my GitHub
            </motion.a>
        </div>
    </Reveal>
);
