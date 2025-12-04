'use client'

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
  return (
    <section className={styles.feature} style={{ backgroundColor: bgColor, color: textColor }} data-scroll-snap>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>{subtitle}</p>
          <p className={styles.description}>
            {description.split('\n').map((line, idx) => (
              <span key={idx}>
                {line}
                {idx < description.split('\n').length - 1 && <br />}
              </span>
            ))}
          </p>
          <div className={styles.highlight}>
            {highlight.split('\n').map((line, idx) => (
              <span key={idx}>
                {line}
                {idx < highlight.split('\n').length - 1 && <br />}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.illustration}>
          <div className={styles.iconWrapper}>
            <span className={styles.icon}>{icon}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

