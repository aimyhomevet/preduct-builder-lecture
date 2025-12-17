import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.mainSection}>
          <div className={styles.brand}>
            <h3 className={styles.brandTitle}>MyHomeVet</h3>
            <p className={styles.brandTagline}>
              반려동물 건강이 식지 않도록
            </p>
          </div>

          <nav className={styles.links} aria-label="푸터 네비게이션">
            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>MyHomeVet</h4>
              <ul className={styles.linkList}>
                <li><a href="#hospital-search" aria-label="앱 다운로드">앱 다운로드</a></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>서비스</h4>
              <ul className={styles.linkList}>
                <li><a href="#service-1" aria-label="AI 건강 상담">AI 건강 상담</a></li>
                <li><a href="#service-2" aria-label="병원 예약">병원 예약</a></li>
                <li><a href="#hospital-search" aria-label="병원 찾기">병원 찾기</a></li>
                <li><a href="#service-4" aria-label="반려동물 관리">반려동물 관리</a></li>
                <li><a href="#service-5" aria-label="진료 기록">진료 기록</a></li>
                <li><a href="#service-6" aria-label="건강 알림">건강 알림</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className={styles.companyInfo}>
          <p className={styles.companyName}>마이홈벳AI</p>
          <div className={styles.infoRow}>
            <span>주소: 서울특별시 강서구 화곡로 416, 628호(등촌동, 가양역 더스카이밸리5차 지식산업센터)</span>
            <span>대표자명: 이동근</span>
            <span>사업자등록번호: 618-02-75970</span>
            <span>위치정보관리책임자: 이동근</span>
          </div>
          <div className={styles.infoRow}>
            <a href="#" aria-label="사업자정보확인">사업자정보확인</a>
            <span aria-hidden="true">|</span>
            <a href="/terms/policy" aria-label="이용약관">이용약관</a>
            <span aria-hidden="true">|</span>
            <a href="/terms/privacy" aria-label="개인정보처리방침">개인정보처리방침</a>
            <span aria-hidden="true">|</span>
            <a href="/terms/location" aria-label="위치기반서비스 이용약관">위치기반서비스 이용약관</a>
            <span aria-hidden="true">|</span>
            <a href="/terms/marketing" aria-label="마케팅 수신 동의">마케팅 수신 동의</a>
          </div>
          <div className={styles.infoRow}>
            <span>고객센터: <a href="mailto:support@myhomevet.ai" aria-label="고객센터 이메일">support@myhomevet.ai</a></span>
          </div>
        </div>
      </div>
    </footer>
  )
}

