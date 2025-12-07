'use client'

import { useEffect, useCallback } from 'react'
import styles from './Header.module.css'

export default function Header() {
  const handleAnchorClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    const link = target.closest('a[href^="#"]')
    
    if (link) {
      const href = link.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const targetId = href.substring(1)
        const targetElement = document.getElementById(targetId)
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
    }
  }, [])

  useEffect(() => {
    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [handleAnchorClick])

  return (
    <header className={styles.header} role="banner">
      <nav className={styles.container} aria-label="주요 네비게이션">
        <div className={styles.logo}>
          <h1 className={styles.logoText}>
            <a href="/" aria-label="MyHomeVet 홈으로 이동">MyHomeVet</a>
          </h1>
        </div>
        <div className={styles.link}>
          <a href="#hospital-search" className={styles.linkText} aria-label="동물병원 찾기 섹션으로 이동">
            동물병원 찾기
          </a>
        </div>
      </nav>
    </header>
  )
}

