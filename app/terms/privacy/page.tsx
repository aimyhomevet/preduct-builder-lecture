import styles from './page.module.css'

export default function PrivacyPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>개인정보처리방침</h1>
        <p className={styles.lastUpdated}>최종 수정일: 2025년 12월 18일</p>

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
          <h2 className={styles.sectionTitle}>3. 개인정보의 수집 항목, 목적 및 보유기간</h2>
          <p className={styles.text}>
            법령에 따라 보존해야 하는 경우를 제외하고는, 원칙적으로 회원 탈퇴 시 지체 없이 파기해야 합니다.
          </p>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '15%' }}>구분</th>
                  <th style={{ width: '25%' }}>수집 항목</th>
                  <th style={{ width: '35%' }}>수집 및 이용 목적</th>
                  <th style={{ width: '25%' }}>보유 및 이용 기간</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>회원 가입<br />(필수)</strong></td>
                  <td>이메일, 비밀번호, 이름, 휴대전화번호, (소셜로그인 시) SNS 고유 식별값</td>
                  <td>회원제 서비스 제공, 본인 확인, 약관 동의 확인</td>
                  <td>회원 탈퇴 시까지</td>
                </tr>
                <tr>
                  <td><strong>진료기록 관리<br />(선택)</strong></td>
                  <td>
                    [신청 정보]<br />
                    이름, 휴대전화번호<br /><br />
                    [의료 정보]<br />
                    병원명, 진료일자, 진료내역(진단명, 처방, 검사결과 등 의료기록 일체)
                  </td>
                  <td>오프라인 진료기록의 앱 내 등록 및 통합 관리, AI 문진 분석</td>
                  <td>회원 탈퇴 시까지 (단, 관계 법령에 따름)</td>
                </tr>
                <tr>
                  <td><strong>진료기록 신청<br />(선택)</strong></td>
                  <td>신청자 이름, 휴대전화번호, 신청 대상 병원명</td>
                  <td>병원에 대한 진료기록 발급 요청 대행 및 결과 통보</td>
                  <td>신청 처리 완료 후 3년<br />(전자상거래법 준용 권고)</td>
                </tr>
                <tr>
                  <td><strong>자동 수집</strong></td>
                  <td>접속 IP, 쿠키, 기기정보(OS, 모델명), 접속 로그, 서비스 이용 기록</td>
                  <td>서비스 부정이용 방지, 통계 분석, 오류 해결</td>
                  <td>회원 탈퇴 시까지<br />(로그는 통신비밀보호법에 따라 3개월)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginTop: '15px' }}>
            <p className={styles.text} style={{ marginBottom: '8px', fontWeight: 'bold' }}>💡 참고 (법령에 의한 보존)</p>
            <ul className={styles.subList}>
              <li>계약 또는 청약철회 등에 관한 기록: 5년 (전자상거래법)</li>
              <li>소비자의 불만 또는 분쟁처리에 관한 기록: 3년 (전자상거래법)</li>
              <li>서비스 접속 기록(로그): 3개월 (통신비밀보호법)</li>
            </ul>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>4. 개인정보의 제3자 제공</h2>
          <p className={styles.text}>
            사용자가 '진료기록 신청' 기능을 사용할 때, 사용자의 정보를 <strong>'병원'</strong>이라는 제3자에게 넘겨주게 됩니다. 이 경우 반드시 별도의 동의를 받아야 하며, 그때 고지해야 할 내용입니다.
          </p>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '25%' }}>제공받는 자</th>
                  <th style={{ width: '25%' }}>제공받는 자의 이용 목적</th>
                  <th style={{ width: '30%' }}>제공하는 개인정보 항목</th>
                  <th style={{ width: '20%' }}>보유 및 이용 기간</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>사용자가 진료기록 발급을 요청한 동물병원</td>
                  <td>신청인(보호자) 신원 확인 및 진료기록 발급 처리</td>
                  <td>이름, 휴대전화번호, 반려동물 정보(이름, 품종 등 식별 정보)</td>
                  <td>진료기록 발급 처리 완료 시까지 (또는 병원 내부 방침에 따름)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>5. 개인정보 처리의 위탁 및 국외 이전</h2>
          <p className={styles.text}>
            회사는 서비스 운영을 위해 다음과 같이 개인정보 처리를 위탁하고 있으며, 서버 운영을 위해 국외로 데이터를 이전하고 있습니다.
          </p>

          <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '20px 0 10px 0' }}>1) 개인정보 처리 위탁</h3>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '30%' }}>수탁 업체</th>
                  <th style={{ width: '70%' }}>위탁 업무 내용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Google LLC (Gemini)</td>
                  <td>AI 기반 상담 및 의료 진료 기록(이미지/텍스트) 분석</td>
                </tr>
                <tr>
                  <td>Supabase Inc.</td>
                  <td>서비스 데이터베이스 호스팅 및 인증 관리 시스템 운영</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '30px 0 10px 0' }}>2) 개인정보의 국외 이전</h3>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '20%' }}>이전받는 자<br />(국가)</th>
                  <th style={{ width: '25%' }}>이전 항목</th>
                  <th style={{ width: '25%' }}>이전 일시 및 방법</th>
                  <th style={{ width: '30%' }}>이전 목적 및 보유기간</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Supabase Inc.<br />(미국/싱가포르)</td>
                  <td>회원 정보, 반려동물 정보, 진료 기록 등 DB 저장 정보 일체</td>
                  <td>서비스 이용 시 네트워크를 통해 수시 전송</td>
                  <td>
                    <strong>목적:</strong> 데이터 저장 및 클라우드 시스템 운영<br />
                    <strong>기간:</strong> 회원 탈퇴 또는 위탁 계약 종료 시까지
                  </td>
                </tr>
                <tr>
                  <td>Google LLC<br />(미국)</td>
                  <td>문진 내용, 진료기록 이미지 등 분석 요청 데이터</td>
                  <td>AI 기능 사용 시 네트워크를 통해 전송</td>
                  <td>
                    <strong>목적:</strong> AI 분석 결과 생성<br />
                    <strong>기간:</strong> 분석 완료 즉시 삭제 (학습용 사용 안 함 설정 시)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
            <p>전화: 070-7954-2252</p>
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
