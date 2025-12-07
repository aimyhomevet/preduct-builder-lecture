'use client'

import { useEffect, useRef } from 'react'

interface UseFadeInOptions {
  duration?: number
  delay?: number
  trigger?: boolean
}

export function useFadeIn(options: UseFadeInOptions = {}) {
  const { duration = 1000, delay = 0, trigger = true } = options
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!trigger || !elementRef.current) return

    const element = elementRef.current
    let startTime: number | null = null
    let frameId: number | null = null

    const startAnimation = () => {
      startTime = performance.now() + delay
      element.style.opacity = '0'
      element.style.transition = 'none'

      const animate = (now: number) => {
        if (!startTime) return

        const elapsed = now - startTime
        if (elapsed < 0) {
          frameId = requestAnimationFrame(animate)
          return
        }

        const progress = Math.min(elapsed / duration, 1)
        element.style.opacity = String(progress)
        element.style.transition = `opacity ${duration}ms ease-out`

        if (progress < 1) {
          frameId = requestAnimationFrame(animate)
        } else {
          element.style.opacity = '1'
        }
      }

      frameId = requestAnimationFrame(animate)
    }

    startAnimation()

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
      }
    }
  }, [duration, delay, trigger])

  return elementRef
}
