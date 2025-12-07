'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import { Apple, QrCode, ChevronDown } from 'lucide-react'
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
            <Apple className={styles.btnIcon} />
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>Download on the</span>
              <span className={styles.btnLargeText}>App Store</span>
            </div>
          </button>

          <button className={styles.googlePlayBtn}>
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              width={135}
              height={40}
              className={styles.playStoreImage}
            />
          </button>

          <button className={styles.qrBtn}>
            <QrCode className={styles.qrIcon} />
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
    </section>
  )
}

