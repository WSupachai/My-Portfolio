import HeaderNav from '@/src/components/sections/HeaderNav';
import HeroVisual from '@/src/components/sections/HeroVisual';
import { Reveal } from '@/src/components/motion/Reveal';
import CountUp from '@/src/components/motion/CountUp';

export default function HeroSectionCyber() {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-background text-white overflow-hidden relative">

      {/* --- Background Effects (Global) --- */}
      {/* 1. Grid Pattern พื้นหลัง (จางลงที่ขอบ) */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
           style={{
             backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
             backgroundSize: '50px 50px'
           }}>
      </div>

      {/* 2. Top Right Glow (แสงฟุ้งมุมขวาบน) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent opacity-5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* --- LEFT SIDE: Content --- */}
      <div className="w-full md:w-[55%] relative flex flex-col justify-center p-8 md:p-20 z-10">

        {/* Header / Nav */}
        <HeaderNav />

        {/* Main Text: โผล่ไล่ทีละบรรทัดตอนเปิดหน้า */}
        <div className="mt-20 md:mt-0">
            <Reveal onMount delay={0.1} distance={16}>
              <span className="font-heading text-accent tracking-widest text-sm uppercase font-bold mb-4 block">
                  Introduction
              </span>
            </Reveal>

            <h1 className="font-heading text-6xl md:text-8xl font-bold leading-tight mb-6">
              <Reveal onMount delay={0.2} distance={40} className="block">
                Full-Stack
              </Reveal>
              <Reveal onMount delay={0.35} distance={40} className="block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                  Developer
                </span>
                <span className="text-accent">.</span>
              </Reveal>
            </h1>

            <Reveal onMount delay={0.5}>
              <p className="text-gray-400 text-lg md:text-xl max-w-md mb-10 font-light">
                A web developer focused on performance and aesthetics. Constantly learning new technologies to deliver high-quality solutions that meet user needs.
              </p>
            </Reveal>

            {/* Stats - ตัวเลขนับขึ้น */}
            <Reveal onMount delay={0.65}>
              <div className="flex gap-16 mt-20 border-t border-gray-800 pt-8">
                <div>
                  <h3 className="font-heading text-5xl font-bold text-white mb-1">
                    <CountUp value={3} delay={0.8} /><span className="text-accent">+</span>
                  </h3>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Years of Experience in software development</p>
                </div>

                <div>
                  <h3 className="font-heading text-5xl font-bold text-white mb-1">
                    <CountUp value={calculateAge('2000-03-05')} delay={0.9} />
                  </h3>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Age</p>
                </div>
              </div>
            </Reveal>
        </div>
      </div>

      {/* --- RIGHT SIDE: Image Composition --- */}
      <HeroVisual />
    </div>
  );
}

function calculateAge(birthDateInput: Date | string): number {
  const birthDate = new Date(birthDateInput);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}
