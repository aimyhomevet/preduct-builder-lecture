'use client'

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import Image from 'next/image'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollDotRef = useRef<HTMLDivElement>(null)

  const updateScrollProgress = useCallback(() => {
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
  }, [])

  useEffect(() => {
    // 초기 설정
    updateScrollProgress()

    // 스크롤 이벤트 리스너
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress)

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
    }
  }, [updateScrollProgress])

  const backgroundImageUrl = useMemo(
    () => 'https://images.unsplash.com/photo-1551717743-49959800b1f6?q=80&w=2070&auto=format&fit=crop',
    []
  )

  return (
    <section className={styles.hero} data-scroll-snap aria-label="메인 히어로 섹션">
      <div className={styles.backgroundImage}>
        <Image
          src={backgroundImageUrl}
          alt="반려동물과 함께하는 행복한 일상"
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="100vw"
        />
      </div>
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
          <button 
            className={styles.appStoreBtn}
            aria-label="App Store에서 다운로드"
          >
            <span className={styles.appleIcon} aria-hidden="true">🍎</span>
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>Download on the</span>
              <span className={styles.btnLargeText}>App Store</span>
            </div>
          </button>
          <button 
            className={styles.googlePlayBtn}
            aria-label="Google Play에서 다운로드"
          >
            <span className={styles.playIcon} aria-hidden="true">▶</span>
            <div className={styles.btnText}>
              <span className={styles.btnSmallText}>GET IT ON</span>
              <span className={styles.btnLargeText}>Google Play</span>
            </div>
          </button>
          <button 
            className={styles.qrBtn}
            aria-label="QR 코드 표시"
          >
            <span className={styles.qrIcon} aria-hidden="true">▦</span>
          </button>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollBar}>
          <div ref={scrollDotRef} className={styles.scrollDot}></div>
        </div>
      </div>
      <div className={styles.scrollDown} aria-label="아래로 스크롤">
        <span aria-hidden="true">↓</span>
      </div>
    </section>
  )
}

