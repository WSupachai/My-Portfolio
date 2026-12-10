'use client'
import { Phone, Mail, MapPin } from 'lucide-react';
import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

// ค่าจาก EmailJS Dashboard (ตั้งใน .env.local และใน Environment Variables ของ Vercel)
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

// กันบอท: ถ้ากรอกฟอร์มเสร็จเร็วกว่านี้ถือว่าเป็นบอท
const MIN_FILL_TIME_MS = 3000

type SendStatus = 'idle' | 'success' | 'error' | 'config-error'

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null); // ใช้สำหรับอ้างอิง Form
  const [isLoading, setIsLoading] = useState(false); // สถานะกำลังส่ง
  const [status, setStatus] = useState<SendStatus>('idle'); // ผลการส่ง
  const startTime = useRef(0);

  // จับเวลาตอนที่ฟอร์มแสดงบนจอ (เรียก Date.now() ใน effect ไม่ใช่ตอน render)
  useEffect(() => {
    startTime.current = Date.now();
  }, []);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    //เช็คความปลอดภัย: ถ้าหาฟอร์มไม่เจอ ให้หยุดทำงาน (กัน Error)
    const form = formRef.current
    if (!form) return
    setStatus('idle');

    // honeypot และจับเวลา: ถ้าเป็นบอท ทำเหมือนส่งสำเร็จ แต่ไม่ส่งจริง
    const isBot = form.company.value !== "" || Date.now() - startTime.current < MIN_FILL_TIME_MS
    if (isBot) {
      setStatus('success');
      form.reset();
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error('EmailJS environment variables are missing');
      setStatus('config-error');
      return;
    }

    setIsLoading(true);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus('success');
      form.reset();
    } catch (error) {
      console.error('Failed to send email:', error);
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  }

  //1c1c22

  return (
    <section className={`bg-[#030303] min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-[#27272c] p-8 rounded-xl shadow-lg order-2 md:order-1">
          <h3 className="text-4xl font-bold text-emerald-400 mb-6">Let&apos;s work together</h3>
          <p className="text-gray-400 mb-8 text-sm">
            If you are interested in working together, please send me a message.
          </p>

          {/* ref={formRef} และ onSubmit={sendEmail} คือส่วนสำคัญ */}
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* First Name */}
              <input
                type="text"
                name="firstname"
                placeholder="Firstname"
                className="w-full bg-[#1c1c22] text-white border border-gray-700 rounded-md px-4 py-3 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
              />
              {/* Last Name */}
              <input
                type="text"
                name="lastname"
                placeholder="Lastname"
                className="w-full bg-[#1c1c22] text-white border border-gray-700 rounded-md px-4 py-3 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Email */}
              <input
                type="email"
                name="email"
                required
                placeholder="Your email address"
                className="w-full bg-[#1c1c22] text-white border border-gray-700 rounded-md px-4 py-3 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
              />
              {/* Phone */}
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                className="w-full bg-[#1c1c22] text-white border border-gray-700 rounded-md px-4 py-3 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
              />
            </div>

            {/* Message Textarea */}
            <textarea
              placeholder="Type your message here."
              name="message"
              className="w-full bg-[#1c1c22] text-white border border-gray-700 rounded-md px-4 py-3 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition resize-none"
            ></textarea>

            <input
              type="text"
              name="company"
              style={{ display: "none" }}
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading} // ป้องกันการกดซ้ำขณะส่ง
              className={`font-semibold py-3 px-8 rounded-full transition duration-300 
                active:scale-95
                ${isLoading
                ? "bg-gray-500 cursor-not-allowed text-white"
                : "bg-emerald-400 hover:bg-emerald-500 text-black"
                }`}
            >
              {isLoading ? "Sending..." : "Send message"}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="text-emerald-400 mt-2">Thank you! Your message has been sent. I will get back to you shortly.</p>
              )}
              {status === 'error' && (
                <p className="text-red-500 mt-2">Failed to send message. Please try again.</p>
              )}
              {status === 'config-error' && (
                <p className="text-red-500 mt-2">The contact form is not available right now. Please email me directly.</p>
              )}
            </div>

          </form>
        </div>
        <div className="flex flex-col justify-center space-y-8 order-1 md:order-2 pl-0 md:pl-10 text-white">
          {/* Phone Item */}
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#27272c] rounded-md flex items-center justify-center text-emerald-400 shrink-0">
              {/* Icon Phone */}
              <Phone size={30} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Phone</p>
              <p className="text-xl font-medium">(+66) 972 403 847</p>
            </div>
          </div>
          {/* Email Item */}
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#27272c] rounded-md flex items-center justify-center text-emerald-400 shrink-0">
              {/* Icon Mail */}
              < Mail size={30} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-xl font-medium">supachaiwijaiya@gmail.com</p>
            </div>
          </div>
          {/* Address Item */}
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#27272c] rounded-md flex items-center justify-center text-emerald-400 shrink-0">
              {/* Icon Location */}
              <MapPin size={30} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Address</p>
              <p className="text-xl font-medium">Mueang Samut Prakan, Samut Prakan 10280</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}    
