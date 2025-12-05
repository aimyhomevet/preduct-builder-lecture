import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.mainSection}>
          <div className={styles.brand}>
            <h3 className={styles.brandTitle}>MyHomeVet</h3>
            <p className={styles.brandTagline}>
              반려동물 건강이 식지 않도록
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>MyHomeVet</h4>
              <ul className={styles.linkList}>
                <li><a href="#">앱 다운로드</a></li>
              </ul>
            </div>

            <div className={styles.linkColumn}>
              <h4 className={styles.linkTitle}>서비스</h4>
              <ul className={styles.linkList}>
                <li><a href="#">AI 건강 상담</a></li>
                <li><a href="#">병원 예약</a></li>
                <li><a href="#">병원 찾기</a></li>
                <li><a href="#">반려동물 관리</a></li>
                <li><a href="#">진료 기록</a></li>
                <li><a href="#">건강 알림</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.companyInfo}>
          <p className={styles.companyName}>마이홈벳AI</p>
          <div className={styles.infoRow}>
            <span>주소: [회사 주소]</span>
            <span>대표자명: [대표자명]</span>
            <span>사업자등록번호: [사업자등록번호]</span>
          </div>
          <div className={styles.infoRow}>
            <a href="#">사업자정보확인</a>
            <span>|</span>
            <a href="/terms/policy">이용약관</a>
            <span>|</span>
            <a href="/terms/privacy">개인정보처리방침</a>
            <span>|</span>
            <a href="/terms/marketing">마케팅 수신 동의</a>
          </div>
          <div className={styles.infoRow}>
            <span>통신판매업: [통신판매업 신고번호]</span>
            <span>고객센터: cs@myhomevet.ai</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

