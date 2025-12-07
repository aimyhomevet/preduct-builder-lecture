'use client'

import { useMemo } from 'react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import styles from './ServiceFeature.module.css'

interface ServiceFeatureProps {
  title: string
  subtitle: string
  description: string
  highlight: string
  icon: string
  bgColor: string
  textColor?: string
}

export default function ServiceFeature({
  title,
  subtitle,
  description,
  highlight,
  icon,
  bgColor,
  textColor = '#333333'
}: ServiceFeatureProps) {
  const { elementRef, hasIntersected } = useIntersectionObserver({
    threshold: 0.2,
    rootMargin: '0px',
    triggerOnce: true,
  })

  const descriptionLines = useMemo(() => description.split('\n'), [description])
  const highlightLines = useMemo(() => highlight.split('\n'), [highlight])

  return (
    <section 
      ref={elementRef as React.RefObject<HTMLElement>}
      className={`${styles.feature} ${hasIntersected ? styles.visible : ''}`} 
      style={{ backgroundColor: bgColor, color: textColor }} 
      data-scroll-snap
      aria-labelledby={`feature-title-${title}`}
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 id={`feature-title-${title}`} className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>{subtitle}</p>
          <p className={styles.description}>
            {descriptionLines.map((line, idx) => (
              <span key={idx}>
                {line}
                {idx < descriptionLines.length - 1 && <br />}
              </span>
            ))}
          </p>
          <div className={styles.highlight}>
            {highlightLines.map((line, idx) => (
              <span key={idx}>
                {line}
                {idx < highlightLines.length - 1 && <br />}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.illustration}>
          <div className={styles.iconWrapper}>
            <span className={styles.icon} aria-hidden="true">{icon}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

