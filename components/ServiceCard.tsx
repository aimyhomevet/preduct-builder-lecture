import styles from './ServiceCard.module.css'

interface ServiceCardProps {
  service: {
    id: number
    title: string
    subtitle: string
    description: string
    highlight: string
    icon: string
  }
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{service.icon}</div>
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.subtitle}>{service.subtitle}</p>
      <p className={styles.description}>
        {service.description.split('\n').map((line, idx) => (
          <span key={idx}>
            {line}
            {idx < service.description.split('\n').length - 1 && <br />}
          </span>
        ))}
      </p>
      <div className={styles.highlight}>
        {service.highlight.split('\n').map((line, idx) => (
          <span key={idx}>
            {line}
            {idx < service.highlight.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  )
}







