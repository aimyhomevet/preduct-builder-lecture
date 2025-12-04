'use client'

import { useEffect } from 'react'

export default function ScrollSnap() {
  useEffect(() => {
    let isScrolling = false
    let scrollTimeout: NodeJS.Timeout
    let wheelDelta = 0
    let lastWheelTime = 0

    // 현재 화면에 가장 많이 보이는 섹션 찾기
    const getCurrentSection = (): HTMLElement | null => {
      const sections = Array.from(document.querySelectorAll('[data-scroll-snap]')) as HTMLElement[]
      const windowHeight = window.innerHeight
      const currentScroll = window.scrollY
      const viewportCenter = currentScroll + windowHeight / 2

      let closestSection: HTMLElement | null = null
      let closestDistance = Infinity

      for (const section of sections) {
        const sectionTop = section.offsetTop
        const sectionBottom = sectionTop + section.offsetHeight
        const sectionCenter = sectionTop + section.offsetHeight / 2

        // 섹션이 뷰포트 안에 있는지 확인
        if (sectionTop <= viewportCenter && sectionBottom >= viewportCenter) {
          const distance = Math.abs(viewportCenter - sectionCenter)
          if (distance < closestDistance) {
            closestDistance = distance
            closestSection = section
          }
        }
      }

      // 뷰포트 안에 섹션이 없으면 가장 가까운 섹션 찾기
      if (!closestSection) {
        for (const section of sections) {
          const sectionTop = section.offsetTop
          const sectionCenter = sectionTop + section.offsetHeight / 2
          const distance = Math.abs(viewportCenter - sectionCenter)
          if (distance < closestDistance) {
            closestDistance = distance
            closestSection = section
          }
        }
      }

      return closestSection
    }

    // 다음/이전 섹션 찾기
    const getNextSection = (currentSection: HTMLElement, direction: 'up' | 'down'): HTMLElement | null => {
      const sections = Array.from(document.querySelectorAll('[data-scroll-snap]')) as HTMLElement[]
      const currentIndex = sections.indexOf(currentSection)

      if (direction === 'down') {
        // 다음 섹션
        return currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null
      } else {
        // 이전 섹션
        return currentIndex > 0 ? sections[currentIndex - 1] : null
      }
    }

    const scrollToSection = (section: HTMLElement) => {
      if (isScrolling) return

      isScrolling = true
      const targetTop = section.offsetTop

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      })

      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        isScrolling = false
      }, 1000)
    }

    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) {
        e.preventDefault()
        return
      }

      const now = Date.now()
      const timeSinceLastWheel = now - lastWheelTime
      lastWheelTime = now

      // 휠 델타 누적 (연속 스크롤 감지)
      wheelDelta += e.deltaY

      // 일정 시간이 지나면 델타 리셋
      if (timeSinceLastWheel > 150) {
        wheelDelta = e.deltaY
      }

      // 델타가 충분히 쌓였을 때만 섹션 이동
      if (Math.abs(wheelDelta) < 50) {
        return
      }

      const direction = wheelDelta > 0 ? 'down' : 'up'
      wheelDelta = 0 // 리셋

      const currentSection = getCurrentSection()
      if (!currentSection) return

      const nextSection = getNextSection(currentSection, direction)
      if (nextSection && nextSection !== currentSection) {
        e.preventDefault()
        scrollToSection(nextSection)
      }
    }

    // 터치 이벤트 처리 (모바일)
    let touchStartY = 0
    let touchStartTime = 0

    const handleTouchStart = (e: TouchEvent) => {
      if (isScrolling) return
      touchStartY = e.touches[0].clientY
      touchStartTime = Date.now()
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling) return

      const touchEndY = e.changedTouches[0].clientY
      const touchEndTime = Date.now()
      const diff = touchStartY - touchEndY
      const timeDiff = touchEndTime - touchStartTime

      // 빠른 스와이프만 처리 (300ms 이내, 80px 이상)
      if (timeDiff < 300 && Math.abs(diff) > 80) {
        const currentSection = getCurrentSection()
        if (!currentSection) return

        const direction = diff > 0 ? 'down' : 'up'
        const nextSection = getNextSection(currentSection, direction)

        if (nextSection && nextSection !== currentSection) {
          scrollToSection(nextSection)
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      clearTimeout(scrollTimeout)
    }
  }, [])

  return null
}

