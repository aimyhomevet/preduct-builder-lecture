'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className={styles.hero} data-scroll-snap aria-label="메인 히어로 섹션">
      <motion.div className={styles.backgroundImage} style={{ y, opacity }}>
        <div className={styles.gradientOverlay} />
        <Image
          src="https://images.unsplash.com/photo-1551717743-49959800b1f6?q=80&w=2070&auto=format&fit=crop"
          alt="반려동물과 함께하는 행복한 일상"
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="100vw"
        />
        <div className={styles.meshGradient} />
      </motion.div>

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className={styles.title}>
            <span className={styles.titleHighlight}>건강 관리 열정</span>
            <br />
            식지 않도록
          </h1>
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            반려동물, <br className={styles.mobileBreak} />
            <span className={styles.brandText}>지금 MyHomeVet됩니다</span>
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.downloadSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <button className={styles.appStoreBtn}>
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.btnIcon}>
              <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>Download on the</span>
              <span className={styles.btnLargeText}>App Store</span>
            </div>
          </button>

          <button className={styles.googlePlayBtn}>
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.btnIcon}>
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.19,15.5L14.54,12.85L17.19,10.19L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>GET IT ON</span>
              <span className={styles.btnLargeText}>Google Play</span>
            </div>
          </button>

        </motion.div>
      </div>

      <motion.div
        className={styles.scrollDown}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section >
  )
}

