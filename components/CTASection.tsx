import styles from './CTASection.module.css'

export default function CTASection() {
  return (
    <section className={styles.cta} data-scroll-snap>
      <div className={styles.container}>
        <h2 className={styles.title}>지금 시작하기</h2>
        <p className={styles.description}>
          MyHomeVet 앱을 다운로드하고
          <br />
          반려동물의 건강을 지켜보세요
        </p>
        <button className={styles.button}>앱 다운로드</button>
      </div>
    </section>
  )
}

