import styles from './page.module.css'

export default function TermsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>이용약관</h1>
        <p className={styles.lastUpdated}>최종 수정일: 2026년 1월 30일</p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제1조 (목적)</h2>
          <p className={styles.text}>
            본 약관은 마이홈벳AI(이하 "서비스")를 제공하는 마이홈벳(이하 "회사")과 이를 이용하는 사용자(이하 "회원") 간의 서비스 이용에 관한 조건 및 절차, 회사와 회원의 권리, 의무, 책임사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제2조 (용어 정의)</h2>
          <ol className={styles.list}>
            <li><strong>서비스:</strong> AI 기반 반려동물 상담 및 콘텐츠 서비스를 제공하는 플랫폼</li>
            <li><strong>회원:</strong> 서비스를 이용하는 개인 또는 법인</li>
            <li><strong>내용:</strong> 서비스에서 제공하는 모든 텍스트, 이미지, 영상, 데이터 등</li>
            <li><strong>개인정보:</strong> 개인정보보호법에 따른 개인정보를 의미합니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제3조 (약관의 효력 및 변경)</h2>
          <ol className={styles.list}>
            <li>본 약관은 서비스 화면에 게시하거나 기타의 방법으로 회원에게 공지함으로써 효력을 발생합니다.</li>
            <li>회사는 법령 변경, 서비스 정책 변화 등의 사유로 약관을 수정할 필요가 있는 경우, 수정될 약관의 효력 발생 최소 30일 전에 이를 공지합니다.</li>
            <li>약관 변경 공지는 서비스 화면, 이메일, SMS 등의 방법으로 이루어집니다.</li>
            <li>회원은 변경된 약관에 동의하지 않을 경우, 변경 공지 후 30일 이내에 서비스 이용을 중단하고 탈퇴할 수 있습니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제4조 (서비스 이용계약)</h2>
          <p className={styles.text}>
            이용계약은 회원가입 신청 후 회사의 승낙으로 체결됩니다. 회사는 회원가입 신청의 승낙을 제한할 수 있습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제5조 (서비스 제공 및 변경)</h2>
          <ol className={styles.list}>
            <li>회사는 AI 기반 전문 상담, AI 기반 콘텐츠, 매주 토큰 제공, 간편 결제 및 토큰 충전 등의 서비스를 제공합니다.</li>
            <li>회사는 운영상 또는 기술상 필요에 따라 서비스의 일부를 변경할 수 있으며, 변경될 서비스 내용은 사전에 공지됩니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제6조 (서비스 이용료)</h2>
          <p className={styles.text}>
            회사는 서비스 이용에 대한 대가로서 이용료를 부과할 수 있습니다. 이용료의 구체적인 내용은 사전 공지를 통해 안내됩니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제7조 (회원의 의무)</h2>
          <ol className={styles.list}>
            <li>회원은 서비스 이용 시 관련 법령, 본 약관의 규정, 이용안내 및 서비스 관련 공지사항을 준수해야 합니다.</li>
            <li>회원은 서비스 이용과 관련하여 불법적 또는 부당한 행위를 해서는 안 됩니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제8조 (지적 재산권)</h2>
          <p className={styles.text}>
            서비스에 포함된 모든 지적 재산권은 회사에 귀속됩니다. 회원은 회사의 사전 동의 없이 이를 사용할 수 없습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제9조 (개인정보 보호)</h2>
          <p className={styles.text}>
            회사는 회원의 개인정보를 보호하며, 관련 법령 및 회사의 개인정보 처리방침에 따라 처리합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제10조 (책임의 제한)</h2>
          <p className={styles.text}>
            회사는 서비스 제공에 있어 가능한 최선을 다하나, 서비스의 지속성, 안정성 등을 보장하지 않습니다. 회사는 법적으로 허용되는 최대한도 내에서 서비스 이용으로 인한 손해에 대한 책임을 지지 않습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제11조 (면책 조항)</h2>
          <ol className={styles.list}>
            <li>회사는 회원이 약관을 위반하거나, 회원의 과실로 인한 서비스 이용 장애에 대해 책임을 지지 않습니다.</li>
            <li>사용자가 입력한 정보를 토대로 AI가 생성한 내용으로 인해 발생한 과실에 대해 회사는 책임을 지지 않습니다.</li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제12조 (서비스 이용 제한 및 해지)</h2>
          <p className={styles.text}>
            회사는 약관 위반, 법률 위반 등의 사유로 회원의 서비스 이용을 제한하거나 해지할 수 있습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제13조 (분쟁 해결)</h2>
          <p className={styles.text}>
            회원과 회사 간 분쟁이 발생할 경우, 상호 협의로 해결을 시도합니다. 협의로 해결되지 않을 경우, 서울중앙지방법원을 제1심 관할 법원으로 합니다. 국제적인 분쟁의 경우, 해당 회원의 거주 국가 법률에 따라 처리됩니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>제14조 (시행일)</h2>
          <p className={styles.text}>
            본 약관은 2026년 1월 30일부터 시행됩니다.
          </p>
        </section>
      </div>
    </div>
  )
}
