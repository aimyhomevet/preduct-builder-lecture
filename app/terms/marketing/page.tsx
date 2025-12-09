import Link from 'next/link'
import styles from './page.module.css'

export default function MarketingPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>마케팅 수신 동의</h1>
        <p className={styles.lastUpdated}>최종 수정일: 2025년 12월 1일</p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제1조 (목적)</h2>
          <p className={styles.text}>
            본 마케팅 수신 동의는 마이홈벳AI(이하 "회사")가 제공하는 서비스 관련 정보 및 광고성 정보를 전자적 전송매체를 통해 전송하기 위해 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 제50조에 따라 이용자의 사전 동의를 받기 위한 것입니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제2조 (수신 정보의 내용)</h2>
          <p className={styles.text}>
            회사가 제공하는 마케팅 정보는 다음과 같습니다:
          </p>
          <ol className={styles.list}>
            <li><strong>서비스 관련 정보</strong>
              <ul className={styles.subList}>
                <li>신규 서비스 및 기능 안내</li>
                <li>서비스 업데이트 소식</li>
                <li>반려동물 건강 관리 팁 및 정보</li>
              </ul>
            </li>
            <li><strong>이벤트 및 프로모션</strong>
              <ul className={styles.subList}>
                <li>할인 및 쿠폰 정보</li>
                <li>이벤트 참여 안내</li>
                <li>특별 프로모션 및 혜택 정보</li>
              </ul>
            </li>
            <li><strong>맞춤형 광고</strong>
              <ul className={styles.subList}>
                <li>이용자의 관심사에 기반한 서비스 추천</li>
                <li>반려동물 맞춤 상품 및 서비스 정보</li>
              </ul>
            </li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제3조 (전송 방법 및 빈도)</h2>
          <ol className={styles.list}>
            <li><strong>전송 방법:</strong> 이메일, SMS, 앱 푸시 알림, 카카오톡 등</li>
            <li><strong>전송 빈도:</strong> 주요 이벤트 및 프로모션 진행 시 또는 월 1~4회 정도</li>
            <li>회사는 과도한 마케팅 정보 전송을 지양하며, 이용자에게 유익한 정보를 제공하기 위해 노력합니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제4조 (개인정보의 이용)</h2>
          <p className={styles.text}>
            마케팅 수신 동의 시 수집되는 개인정보는 다음과 같습니다:
          </p>
          <ul className={styles.list}>
            <li>이메일 주소</li>
            <li>휴대폰 번호</li>
            <li>이름 (선택)</li>
            <li>서비스 이용 내역 및 관심사 정보</li>
          </ul>
          <p className={styles.text}>
            수집된 개인정보는 마케팅 및 광고 목적으로만 사용되며, 동의 철회 시 즉시 파기됩니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제5조 (동의 거부 및 철회)</h2>
          <ol className={styles.list}>
            <li>이용자는 마케팅 정보 수신에 대한 동의를 거부할 수 있으며, 동의하지 않더라도 회사가 제공하는 기본 서비스 이용에는 제한이 없습니다.</li>
            <li>이용자는 언제든지 마케팅 정보 수신 동의를 철회할 수 있습니다.</li>
            <li><strong>수신 거부 방법:</strong>
              <ul className={styles.subList}>
                <li>이메일 하단의 '수신거부' 링크 클릭</li>
                <li>앱 내 설정 메뉴에서 마케팅 수신 동의 해제</li>
                <li>고객센터(support@myhomevet.ai)로 수신 거부 요청</li>
                <li>SMS 수신거부 문자 회신</li>
              </ul>
            </li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제6조 (야간 전송 제한)</h2>
          <p className={styles.text}>
            회사는 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」에 따라 오후 9시부터 다음날 오전 8시까지는 광고성 정보를 전송하지 않습니다. 단, 이용자가 별도로 동의한 경우는 예외로 합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제7조 (제3자 제공)</h2>
          <p className={styles.text}>
            회사는 이용자의 마케팅 수신 동의 정보를 원칙적으로 제3자에게 제공하지 않습니다. 다만, 제휴 서비스 등의 마케팅을 위해 제3자 제공이 필요한 경우 별도의 동의를 받습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제8조 (유효기간)</h2>
          <p className={styles.text}>
            마케팅 수신 동의의 유효기간은 동의일로부터 회원 탈퇴 시 또는 동의 철회 시까지입니다. 회사는 2년마다 마케팅 수신 동의 여부를 재확인합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제9조 (문의처)</h2>
          <p className={styles.text}>
            마케팅 수신 동의와 관련하여 문의사항이 있으신 경우 아래 연락처로 문의해 주시기 바랍니다.
          </p>
          <div className={styles.contactBox}>
            <p><strong>고객센터</strong></p>
            <p>이메일: support@myhomevet.ai</p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제10조 (시행일)</h2>
          <p className={styles.text}>
            본 마케팅 수신 동의는 2025년 12월 1일부터 시행됩니다.
          </p>
        </section>

        <div className={styles.backButton}>
          <Link href="/">홈으로 돌아가기</Link>
        </div>
      </div>
    </div>
  )
}



