'use client'

import { useEffect, useCallback } from 'react'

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
    <header className="fixed top-0 left-0 right-0 bg-transparent z-50 py-5 md:py-6" role="banner">
      <nav className="max-w-[1400px] mx-auto px-5 md:px-[60px] flex justify-between items-center" aria-label="주요 네비게이션">
        <div className="flex items-center">
          <h1 className="text-[20px] md:text-[28px] font-extrabold tracking-tighter drop-shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
            <a
              href="/"
              aria-label="MyHomeVet 홈으로 이동"
              className="bg-gradient-to-br from-white to-[#2DD4BF] bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200"
            >
              MyHomeVet
            </a>
          </h1>
        </div>
        <div className="flex items-center">
          <a
            href="#hospital-search"
            className="text-white text-sm md:text-[17px] font-semibold flex items-center gap-2 drop-shadow-sm py-2 px-4 rounded-lg bg-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-lg"
            aria-label="동물병원 찾기 섹션으로 이동"
          >
            동물병원 찾기
          </a>
        </div>
      </nav>
    </header>
  )
}
