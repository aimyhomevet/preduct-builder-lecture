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
import clsx from 'clsx'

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
  textColor = 'text-text-primary',
  isReversed = false
}: ServiceFeatureProps) {
  const descriptionLines = useMemo(() => description.split('\n'), [description])
  const highlightLines = useMemo(() => highlight.split('\n'), [highlight])

  const Icon = ICON_MAP[iconName] || ICON_MAP['default']

  return (
    <section
      className={clsx(
        "min-h-screen flex items-center p-0 relative overflow-hidden snap-start snap-always",
        bgColor,
        textColor
      )}
      data-scroll-snap
    >
      <div className={clsx(
        "container mx-auto px-8 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center",
      )}>
        <motion.div
          className={clsx(
            "flex flex-col gap-6 z-10",
            isReversed ? "lg:order-last" : "lg:order-first"
          )}
          initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight tracking-tighter m-0">
            {title}
          </h2>
          <p className="text-2xl font-semibold text-primary/90 tracking-tight">
            {subtitle}
          </p>
          <p className="text-xl leading-relaxed text-text-secondary">
            {descriptionLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </p>
          <div className="mt-4 p-6 bg-surface border-l-4 border-primary rounded-r-2xl shadow-sm font-medium text-text-primary text-lg">
            {highlightLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={clsx(
            "flex items-center justify-center relative",
            isReversed ? "lg:order-first" : "lg:order-last"
          )}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] flex items-center justify-center relative rounded-full bg-surface shadow-[20px_20px_60px_#d1d5db,-20px_-20px_60px_#ffffff]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-primary/10 -z-10 blur-xl" />
            <Icon className="w-[100px] h-[100px] lg:w-[150px] lg:h-[150px] text-primary drop-shadow-[0_10px_20px_rgba(255,110,46,0.2)]" strokeWidth={1.5} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
