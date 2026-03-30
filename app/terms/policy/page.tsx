import TermsViewer, { TermsVersion } from '../../../components/TermsViewer'
import styles from './page.module.css'

export default function TermsPage() {
  const v1_0Content = (
    <div>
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
          본 약관은 2025년 12월 18일부터 시행됩니다.
        </p>
      </section>
    </div>
  )

  const v1_1Content = (
    <div>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제1조 (목적)</h2>
        <p className={styles.text}>
          본 약관은 마이홈벳AI(이하 "서비스")를 제공하는 마이홈벳(이하 "회사")과 이를 이용하는 사용자(이하 "회원") 간의 서비스 이용에 관한 조건 및 절차, 회사와 회원의 권리, 의무, 책임사항을 규정함을 목적으로 합니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제2조 (용어 정의)</h2>
        <p className={styles.text}>본 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
        <ul className={styles.list}>
          <li><strong>서비스:</strong> AI 기반 반려동물 상담, 진료기록 관리, 건강 분석 및 콘텐츠 서비스를 제공하는 플랫폼</li>
          <li><strong>회원:</strong> 서비스를 이용하는 개인 또는 법인</li>
          <li><strong>내용:</strong> 서비스에서 제공하는 모든 텍스트, 이미지, 영상, 데이터 등</li>
          <li><strong>개인정보:</strong> 개인정보보호법에 따른 개인정보를 의미합니다.</li>
          <li><strong>진료기록:</strong> 동물병원이 반려동물을 진료하면서 작성한 진료부, 검사결과, 처방전, 진단서 등 일체의 의료 관련 기록</li>
          <li><strong>가공정보:</strong> 회사가 수신한 진료기록을 AI 기술 등으로 분석·재구성하여 회원에게 표시하는 정보</li>
          <li><strong>연동 동물병원:</strong> 회원의 요청에 따라 회사와 진료기록 공유 계약을 체결하고 진료기록을 전송하는 동물병원</li>
          <li><strong>정보주체:</strong> 진료기록과 관련된 반려동물 보호자로서 개인정보보호법상 권리를 보유하는 자</li>
        </ul>
        <p className={styles.text} style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>※ 별도로 정의되지 않은 용어는 관련 법령 및 일반 관례에 따릅니다.</p>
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
        <p className={styles.text}>회사는 다음과 같은 서비스를 제공합니다.</p>
        <ul className={styles.list}>
          <li>AI 기반 전문 상담 및 콘텐츠</li>
          <li>반려동물 진료기록 열람·관리 서비스</li>
          <li>AI 기반 건강 분석 및 리포트</li>
          <li>펫보험 연계 서비스</li>
          <li>매주 토큰 제공, 간편 결제 및 토큰 충전</li>
        </ul>
        <p className={styles.text}>회사는 운영상 또는 기술상 필요에 따라 서비스의 일부를 변경할 수 있으며, 변경될 서비스 내용은 사전에 공지됩니다.</p>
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
          <li>회원은 진료기록 연동 기능 이용 시 본인이 적법하게 관리하는 반려동물의 진료기록만을 요청하여야 합니다.</li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제8조 (지적 재산권)</h2>
        <p className={styles.text}>
          서비스에 포함된 모든 지적 재산권은 회사에 귀속됩니다. 회원은 회사의 사전 동의 없이 이를 사용할 수 없습니다. 단, 회원이 제공한 진료기록의 원본에 대한 권리는 회원 및 해당 동물병원에 귀속되며, 회사는 서비스 제공 목적 범위 내에서만 이를 처리합니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제9조 (개인정보 보호)</h2>
        <ol className={styles.list}>
          <li>회사는 회원의 개인정보를 보호하며, 관련 법령 및 회사의 개인정보 처리방침에 따라 처리합니다.</li>
          <li>반려동물 진료기록에는 보호자의 개인정보가 포함되므로, 회사는 개인정보보호법 제15조·제17조·제18조에 따른 별도 동의를 받아 처리합니다.</li>
          <li>진료기록의 구체적인 수집·이용·보관·파기에 관한 사항은 제15조 및 개인정보처리방침에서 정합니다.</li>
          <li>회사는 전송 구간 암호화(TLS 1.3 이상), 저장 데이터 암호화(AES-256), 접근 통제 및 비식별화 등 기술적·관리적 보호 조치를 시행합니다.</li>
          <li>침해 사고 발생 시 72시간 이내 관계 기관 신고 및 회원 통보를 진행합니다.</li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제10조 (책임의 제한)</h2>
        <ol className={styles.list}>
          <li>회사는 서비스 제공에 있어 가능한 최선을 다하나, 서비스의 지속성, 안정성 등을 보장하지 않습니다.</li>
          <li>회사는 법적으로 허용되는 최대한도 내에서 서비스 이용으로 인한 손해에 대한 책임을 지지 않습니다.</li>
          <li>AI가 생성한 건강 리포트 및 분석 결과는 참고용 정보이며, 수의사의 공식 진단을 대체하지 않습니다. 이를 의료적 판단에 임의로 활용하여 발생한 손해에 대해 회사는 책임을 지지 않습니다.</li>
          <li>동물병원이 전송한 진료기록의 오기·누락 등 원본 자체의 오류로 인한 손해에 대해 회사는 책임을 지지 않습니다.</li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제11조 (면책 조항)</h2>
        <ol className={styles.list}>
          <li>회사는 회원이 약관을 위반하거나, 회원의 과실로 인한 서비스 이용 장애에 대해 책임을 지지 않습니다.</li>
          <li>사용자가 입력한 정보를 토대로 AI가 생성한 내용으로 인해 발생한 과실에 대해 회사는 책임을 지지 않습니다.</li>
          <li>천재지변, 사이버 공격 등 불가항력적 사유로 인한 서비스 장애 및 정보 유출에 대해 회사는 책임을 지지 않습니다.</li>
          <li>현행 수의사법상 진료기록 발급 의무가 명시되지 않아 동물병원이 진료기록 전송을 거부하는 경우, 회사는 이를 강제할 수 없으며 이로 인한 서비스 제한에 대해 책임을 지지 않습니다.</li>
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
        <h2 className={styles.sectionTitle}>제15조 (반려동물 진료기록 수집 및 처리)</h2>
        <p className={styles.text}>① 본 조는 회원이 진료기록 연동 기능을 사용할 때 적용됩니다. 해당 기능을 사용하지 않는 회원에게는 적용되지 않습니다.</p>
        <p className={styles.text}>② 수집 항목:</p>
        <ul className={styles.list}>
          <li><strong>필수:</strong> 반려동물 기본정보(이름·종·성별·나이), 진료일자, 병명·증상, 치료내용, 처방약</li>
          <li><strong>선택:</strong> 혈액·영상 등 검사결과, 수술 기록, 예방접종 이력, 담당 수의사 소견</li>
          <li><strong>보호자 정보:</strong> 성명, 연락처 (동물병원 등록 기준), 동물병원 내 고유 등록번호</li>
        </ul>
        <p className={styles.text}>③ 회사는 수집한 진료기록을 서비스 제공, AI 건강 분석, 펫보험 연계, AI 모델 학습 등의 목적으로만 이용하며, 회원의 동의 없이 목적 외로 이용하지 않습니다.</p>
        <p className={styles.text}>④ 진료기록 연동 동의는 선택 사항이며, 동의하지 않더라도 핵심 서비스 이용에 불이익이 없습니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제16조 (AI 분석 및 건강 리포트 서비스)</h2>
        <p className={styles.text}>① 회사는 수집된 진료기록을 기반으로 타임라인 생성, 증상 패턴 분석, 복약 알람 등의 서비스를 제공합니다.</p>
        <div className={styles.contactBox} style={{ borderLeft: '4px solid #ff4d4f', backgroundColor: '#fff1f0' }}>
          <p style={{ fontWeight: 'bold', color: '#cf1322' }}>⚕️ 중요 의료 고지사항</p>
          <p className={styles.text} style={{ fontSize: '14px' }}>
            마이홈벳AI의 모든 분석·예측·권고 내용은 참고용 정보이며, 실제 진료·처방·치료는 반드시 면허 있는 수의사와 상담하여야 합니다.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제17조 (펫보험 연계 서비스)</h2>
        <p className={styles.text}>회사는 회원의 별도 동의를 받아 진료기록을 제휴 보험사에 제공함으로써 보험 가입 심사 간소화 및 청구 자동화 등을 지원합니다. 이는 개인정보보호법상 제3자 제공에 해당하므로 반드시 별도 동의를 거칩니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제18조 (AI 모델 학습 목적 데이터 활용)</h2>
        <p className={styles.text}>회사는 별도 동의한 회원의 데이터를 비식별화 처리 후 AI 모델 학습에 활용할 수 있습니다. 동의 후에도 언제든지 철회할 수 있습니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제19조 (진료기록 관련 회원의 권리)</h2>
        <p className={styles.text}>회원은 진료기록과 관련하여 열람권, 정정·삭제권, 처리 정지권, 전송 요구권, 동의 철회권을 행사할 수 있습니다. 권리 행사는 앱 내 [설정 {'>'} 개인정보 관리]를 통해 가능합니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>제20조 (시행일)</h2>
        <p className={styles.text}>
          본 약관(V1.1)은 2026년 4월 1일부터 시행됩니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>수정 이력</h2>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '20%' }}>버전</th>
                <th style={{ width: '25%' }}>시행일</th>
                <th style={{ width: '55%' }}>주요 변경 내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>V1.1</strong></td>
                <td>2026-04-01</td>
                <td>진료기록 연동 서비스, AI 건강 리포트 안내, 펫보험 연계 및 AI 학습용 데이터 활용 관련 조항 신설</td>
              </tr>
              <tr>
                <td>V1.0</td>
                <td>2025-12-18</td>
                <td>서비스 이용약관 최초 제정</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )

  const versions: TermsVersion[] = [
    {
      id: 'v1.1',
      version: '1.1',
      date: '2026-04-01',
      title: '서비스 이용약관',
      content: v1_1Content
    },
    {
      id: 'v1.0',
      version: '1.0',
      date: '2025-12-18',
      title: '서비스 이용약관',
      content: v1_0Content
    }
  ]


  return <TermsViewer versions={versions} pageTitle="서비스 이용약관" />
}
