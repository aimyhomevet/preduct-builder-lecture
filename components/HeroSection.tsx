'use client'

import { useState, useEffect, useRef } from 'react'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollDotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateScrollProgress = () => {
      const sections = document.querySelectorAll('[data-scroll-snap]')
      if (sections.length === 0) return

      const windowHeight = window.innerHeight
      const scrollTop = window.scrollY
      const documentHeight = document.documentElement.scrollHeight
      const totalScrollableHeight = documentHeight - windowHeight

      if (totalScrollableHeight <= 0) {
        setScrollProgress(0)
        return
      }

      // 현재 스크롤 진행률 계산 (0 ~ 1)
      const progress = Math.min(Math.max(scrollTop / totalScrollableHeight, 0), 1)
      setScrollProgress(progress)

      // dot 위치 업데이트
      if (scrollDotRef.current) {
        const scrollBar = scrollDotRef.current.parentElement
        if (scrollBar) {
          const barHeight = scrollBar.clientHeight
          const dotHeight = scrollDotRef.current.clientHeight
          const maxTop = barHeight - dotHeight
          const top = progress * maxTop
          scrollDotRef.current.style.top = `${top}px`
        }
      }
    }

    // 초기 설정
    updateScrollProgress()

    // 스크롤 이벤트 리스너
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress)

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
    }
  }, [])

  return (
    <section className={styles.hero} data-scroll-snap>
      <div className={styles.backgroundImage}></div>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            건강 관리 열정
            <br />
            식지 않도록
          </h1>
          <p className={styles.subtitle}>반려동물,</p>
          <p className={styles.ctaText}>지금 MyHomeVet됩니다</p>
        </div>
        <div className={styles.downloadSection}>
          <button className={styles.appStoreBtn}>
            <span className={styles.appleIcon}>🍎</span>
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>Download on the</span>
              <span className={styles.btnLargeText}>App Store</span>
            </div>
          </button>
          <button className={styles.googlePlayBtn}>
            <span className={styles.playIcon}>▶</span>
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>GET IT ON</span>
              <span className={styles.btnLargeText}>Google Play</span>
            </div>
          </button>
          <button className={styles.qrBtn}>
            <span className={styles.qrIcon}>▦</span>
          </button>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollBar}>
          <div ref={scrollDotRef} className={styles.scrollDot}></div>
        </div>
      </div>
      <div className={styles.scrollDown}>
        <span>↓</span>
      </div>
    </section>
  )
}

