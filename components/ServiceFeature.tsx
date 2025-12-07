'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Bot,
  Calendar,
  MapPin,
  Activity,
  ClipboardList,
  Bell,
  Stethoscope,
  type LucideIcon
} from 'lucide-react'
import styles from './ServiceFeature.module.css'

const ICON_MAP: Record<string, LucideIcon> = {
  'ai': Bot,
  'calendar': Calendar,
  'search': MapPin,
  'health': Activity,
  'records': ClipboardList,
  'alert': Bell,
  'default': Stethoscope
}

interface ServiceFeatureProps {
  title: string
  subtitle: string
  description: string
  highlight: string
  iconName: string
  bgColor: string
  textColor?: string
  isReversed?: boolean
}

export default function ServiceFeature({
  title,
  subtitle,
  description,
  highlight,
  iconName,
  bgColor,
  textColor = '#333333',
  isReversed = false
}: ServiceFeatureProps) {
  const descriptionLines = useMemo(() => description.split('\n'), [description])
  const highlightLines = useMemo(() => highlight.split('\n'), [highlight])

  const Icon = ICON_MAP[iconName] || ICON_MAP['default']

  return (
    <section
      className={styles.feature}
      style={{ backgroundColor: bgColor, color: textColor }}
      data-scroll-snap
    >
      <div className={`${styles.container} ${isReversed ? styles.reversed : ''}`}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>{subtitle}</p>
          <p className={styles.description}>
            {descriptionLines.map((line, idx) => (
              <span key={idx} className={styles.line}>
                {line}
              </span>
            ))}
          </p>
          <div className={styles.highlight}>
            {highlightLines.map((line, idx) => (
              <span key={idx} className={styles.line}>
                {line}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.illustration}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.iconWrapper}>
            <div className={styles.iconGlow} />
            <Icon className={styles.icon} strokeWidth={1.5} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

