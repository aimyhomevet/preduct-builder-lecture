import styles from './page.module.css'

export default function PrivacyPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>개인정보처리방침</h1>
        <p className={styles.lastUpdated}>최종 수정일: 2026년 1월 30일</p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1. 개요</h2>
          <p className={styles.text}>
            마이홈벳AI(이하 "서비스")는 마이홈벳(이하 "회사")에서 제공하는 반려동물 상담 및 콘텐츠 서비스입니다. 회사는 회원의 개인정보를 보호하기 위해 최선을 다하며, 본 개인정보 처리방침(이하 "방침")은 서비스 이용 과정에서 회사가 수집, 사용, 공유하는 개인정보의 처리 방식에 대해 설명합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>2. 적용 범위</h2>
          <p className={styles.text}>
            본 방침은 서비스 이용과 관련하여 회사가 수집하는 모든 개인정보에 적용됩니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>3. 수집하는 개인정보</h2>
          <p className={styles.text}>
            회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다.
          </p>
          <ol className={styles.list}>
            <li><strong>필수 정보:</strong> 이름, 이메일 주소, 비밀번호, 전화번호, 결제 정보, 반려동물 정보</li>
            <li><strong>선택 정보:</strong> 위치 정보, 프로필 사진, 관심 분야</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>4. 개인정보 처리 목적</h2>
          <p className={styles.text}>
            회사는 수집한 개인정보를 다음 목적으로 사용합니다.
          </p>
          <ul className={styles.list}>
            <li>서비스 제공</li>
            <li>개인 맞춤형 서비스 제공</li>
            <li>서비스 개선</li>
            <li>마케팅 활동</li>
            <li>법적 의무 준수</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>5. 개인정보 처리 방식</h2>
          <ol className={styles.list}>
            <li><strong>내부 처리:</strong> 회사 내부 직원 및 계약업체에 의한 처리</li>
            <li><strong>외부 제공:</strong> 법적 의무 준수, 서비스 제공 목적 외부 업체 공유</li>
            <li><strong>국제 전송:</strong> 서비스 제공을 위해 필요한 경우, 데이터의 국제적 전송이 이루어질 수 있습니다. 이때, 데이터 보호 수준이 회사 기준에 부합하는 국가 또는 조직으로만 전송됩니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>6. 개인정보 보유 및 이용 기간</h2>
          <ol className={styles.list}>
            <li>회원의 서비스 이용 기간 동안 보유</li>
            <li>법적 의무 또는 분쟁 해결 목적으로 필요한 기간 동안 추가 보관</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>7. 회원의 권리</h2>
          <p className={styles.text}>
            회원은 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지 요청 등의 권리를 행사할 수 있습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>8. 개인정보 보호 책임자</h2>
          <p className={styles.text}>
            회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
          </p>
          <div className={styles.contactBox}>
            <p><strong>개인정보 보호 책임자</strong></p>
            <p>이름: 이동근</p>
            <p>연락처: 이메일: moveroot@myhomevet.ai</p>
            <p>전화: +82-10-9889-xxxx</p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>9. 정책 변경</h2>
          <p className={styles.text}>
            회사는 개인정보 처리방침을 변경할 경우, 변경 사항을 서비스 화면 및 공지사항을 통해 최소 30일 전에 공지합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>10. 시행일</h2>
          <p className={styles.text}>
            본 개인정보 처리방침은 2026년 1월 30일부터 시행됩니다.
          </p>
        </section>
      </div>
    </div>
  )
}
