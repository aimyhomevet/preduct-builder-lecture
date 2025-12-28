'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative h-screen min-h-screen flex items-center p-0 overflow-hidden text-text-primary snap-start snap-always bg-background" data-scroll-snap aria-label="메인 히어로 섹션">
      <motion.div className="absolute inset-0 z-0" style={{ y, opacity }}>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background z-10" />
        <Image
          src="https://images.unsplash.com/photo-1551717743-49959800b1f6?q=80&w=2070&auto=format&fit=crop"
          alt="반려동물과 함께하는 행복한 일상"
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="100vw"
        />
        <div
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] z-10 blur-[60px] animate-meshFloat"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 110, 46, 0.15), transparent 60%), radial-gradient(circle at 80% 20%, rgba(255, 227, 46, 0.15), transparent 50%)'
          }}
        />
      </motion.div>

      <div className="relative z-20 w-full max-w-[1200px] mx-auto px-8 flex flex-col justify-center h-full">
        <motion.div
          className="max-w-[800px] mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-[3.5rem] md:text-[6rem] lg:text-[6rem] font-extrabold leading-[1.1] mb-6 tracking-tighter text-text-primary">
            <span className="bg-gradient-to-r from-[#FF6E2E] to-[#FF9F43] bg-clip-text text-transparent">건강 관리 열정</span>
            <br />
            식지 않도록
          </h1>
          <motion.p
            className="text-2xl md:text-[2.5rem] font-medium leading-[1.4] text-text-secondary"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            반려동물, <br className="md:hidden" />
            <span className="font-bold text-primary">지금 MyHomeVet됩니다</span>
          </motion.p>
        </motion.div>

        <motion.div
          className="flex gap-4 items-center flex-wrap flex-col md:flex-row w-full md:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <button className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-surface border border-black/5 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:border-primary/50 cursor-pointer min-h-[60px] w-full md:w-auto justify-center md:justify-start group">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-text-primary flex-shrink-0">
              <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <div className="flex flex-col items-start leading-[1.2]">
              <span className="text-xs text-text-light whitespace-nowrap">Download on the</span>
              <span className="text-lg font-semibold text-text-primary whitespace-nowrap">App Store</span>
            </div>
          </button>

          <button className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-surface border border-black/5 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:border-primary/50 cursor-pointer min-h-[60px] w-full md:w-auto justify-center md:justify-start group">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-text-primary flex-shrink-0">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.19,15.5L14.54,12.85L17.19,10.19L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <div className="flex flex-col items-start leading-[1.2]">
              <span className="text-xs text-text-light whitespace-nowrap">GET IT ON</span>
              <span className="text-lg font-semibold text-text-primary whitespace-nowrap">Google Play</span>
            </div>
          </button>

        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-secondary z-10 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section >
  )
}
