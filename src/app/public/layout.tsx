import type { Metadata } from "next";
import { Inter, Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/src/components/motion/MotionProvider";
import ScrollProgress from "@/src/components/motion/ScrollProgress";

// ฟอนต์ทั้งหมดของหน้า: Inter = เนื้อหา, Outfit = หัวข้อ, Geist Mono = ป้ายกำกับเล็กๆ
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Supachai Wijaiya | Full-Stack Developer",
  description:
    "Portfolio of Supachai Wijaiya, a full-stack developer focused on performance and aesthetics. Projects, skills, experience and contact.",
  openGraph: {
    title: "Supachai Wijaiya | Full-Stack Developer",
    description: "Projects, skills, experience and contact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
