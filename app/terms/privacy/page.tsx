import TermsViewer, { TermsVersion } from '../../../components/TermsViewer'
import styles from './page.module.css'

export default function PrivacyPage() {
  const v1_0Content = (
    <div>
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
        <h2 className={styles.sectionTitle}>3. 개인정보 수집 항목 및 이용 목적</h2>
        <p className={styles.text}>
          회사는 회원가입, 상담, 서비스 신청 등을 위해 아래와 같이 개인정보를 수집하고 있습니다.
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
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>4. 개인정보의 보유 및 이용기간</h2>
        <p className={styles.text}>
          ① 회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
        </p>
        <p className={styles.text}>
          ② 각각의 개인정보 처리 및 보유 기간은 다음과 같습니다.
        </p>
        <ul className={styles.list}>
          <li><strong>회원 가입 및 관리:</strong> 회원 탈퇴 시까지. 다만, 다음의 사유에 해당하는 경우에는 해당 사유 종료 시까지(또는 명시된 기간까지) 보유합니다.
            <ul className={styles.subList}>
              <li>부정 가입 및 이용 방지: 회원 탈퇴 요청 후 재가입 유예 기간인 1개월(30일) 간 해당 정보를 보관합니다.</li>
              <li>관계 법령 위반에 따른 수사·조사 등이 진행 중인 경우: 해당 수사·조사 종료 시까지</li>
            </ul>
          </li>
        </ul>
        <p className={styles.text}>
          ③ 관련 법령에 의한 정보보유 사유: 상법, 전자상거래 등에서의 소비자보호에 관한 법률 등 관계 법령의 규정에 의하여 보존할 필요가 있는 경우 회사는 관계 법령에서 정한 일정한 기간 동안 회원정보를 보관합니다.
        </p>
        <ul className={styles.list}>
          <li>계약 또는 청약철회 등에 관한 기록: 5년 (전자상거래법)</li>
          <li>대금결제 및 재화 등의 공급에 관한 기록: 5년 (전자상거래법)</li>
          <li>소비자의 불만 또는 분쟁처리에 관한 기록: 3년 (전자상거래법)</li>
          <li>웹사이트 방문 기록(로그): 3개월 (통신비밀보호법)</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>5. 개인정보 파기 절차 및 방법</h2>
        <p className={styles.text}>
          ① 파기절차: 회원이 입력한 정보는 목적 달성 후 별도의 DB(종이의 경우 별도의 서류함)로 옮겨져, 내부 방침 및 기타 관련 법령에 의한 정보보호 사유에 따라(보유 및 이용기간 참조) 일정 기간 저장된 후 파기됩니다. 별도 DB로 옮겨진 개인정보는 법률에 의한 경우가 아니고서는 보유 목적 이외의 다른 목적으로 이용되지 않습니다.
        </p>
        <p className={styles.text}>
          ② 파기방법:
        </p>
        <ul className={styles.list}>
          <li><strong>전자적 파일 형태의 정보:</strong> 복구 및 재생할 수 없는 기술적 방법을 사용하여 완전히 삭제합니다.</li>
          <li><strong>종이에 출력된 개인정보:</strong> 분쇄기로 분쇄하거나 소각하여 파기합니다.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>6. 개인정보의 제3자 제공</h2>
        <p className={styles.text}>
          ① 회사는 정보주체의 동의, 법률의 특별한 규정 등 개인정보 보호법 제17조 및 제18조에 해당하는 경우에만 개인정보를 제3자에게 제공합니다.
        </p>
        <p className={styles.text}>
          ② 회사는 이용자의 편의를 위하여 다음과 같이 개인정보를 제3자에게 제공할 수 있으며, 이 경우 서비스 이용 시점에 정보주체에게 별도의 동의를 받습니다.
        </p>

        <p className={styles.text} style={{ fontWeight: 'bold', marginTop: '15px' }}>[진료기록 신청 서비스]</p>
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
                <td>이용자가 선택하여 진료기록 발급을 신청한 동물병원</td>
                <td>진료기록(의무기록) 발급 신청 확인, 본인 및 반려동물 식별, 기록 송부</td>
                <td>신청자 성명, 휴대폰 번호, 반려동물 정보</td>
                <td>병원 업무 처리 목적 달성 시까지 (단, 의료법 등 관련 법령에 따라 병원에서 별도 보관)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>7. 개인정보 처리의 위탁 및 국외 이전</h2>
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
        <h2 className={styles.sectionTitle}>8. 이용자 및 법정대리인의 권리와 그 행사방법</h2>

        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: '15px 0 5px 0' }}>1) 개인정보의 열람 및 정정</h3>
        <p className={styles.text}>
          ① 회원은 언제든지 앱 내 '마이페이지 &gt; 프로필 수정' 메뉴를 통해 자신의 개인정보를 열람하거나 정정할 수 있습니다.<br />
          ② 회원이 개인정보의 오류에 대한 정정을 요청한 경우, 정정을 완료하기 전까지 당해 개인정보를 이용하거나 제3자에게 제공하지 않습니다.
        </p>

        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: '15px 0 5px 0' }}>2) 동의 철회 (회원탈퇴)</h3>
        <p className={styles.text}>
          ① 회원은 회원가입 시 개인정보의 수집·이용 및 제공에 대해 동의하신 내용을 언제든지 철회(회원탈퇴)할 수 있습니다.<br />
          ② 동의 철회는 앱 내 '설정 &gt; 회원 탈퇴' 메뉴를 통해 신청할 수 있으며, 이 경우 회사는 본인 확인 절차를 거친 후 지체 없이 탈퇴 처리를 진행합니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>9. 개인정보 자동 수집 장치의 설치, 운영 및 거부에 관한 사항</h2>
        <p className={styles.text}>
          ① 회사는 이용자에게 개별적인 맞춤서비스를 제공하기 위해 이용정보를 저장하고 수시로 불러오는 '쿠키(cookie)' 또는 이와 유사한 기술(모바일 기기 식별자 등)을 사용합니다.
        </p>
        <p className={styles.text}>
          ② 사용 안내:
        </p>
        <ul className={styles.list}>
          <li><strong>쿠키/세션:</strong> 로그인 상태 유지 및 보안 접속, 사용자 인증을 위해 사용됩니다 (Supabase Auth).</li>
          <li><strong>분석 도구:</strong> 서비스 이용 행태 분석 및 개선을 위해 Google Analytics, Firebase 등을 이용하여 기기 고유 식별자(UUID), 접속 기록 등을 수집할 수 있습니다.</li>
        </ul>
        <p className={styles.text}>
          ③ 거부 방법:
        </p>
        <ul className={styles.list}>
          <li>이용자는 자동 수집 장치 설치 및 정보 수집에 대한 거부권을 가지고 있습니다.</li>
          <li>모바일 기기 설정(설정 &gt; 개인정보보호 &gt; 광고)을 통해 광고 식별자 추적을 제한하거나, 앱 설정을 변경할 수 있습니다. 다만, 필수적인 인증 정보 수집을 거부할 경우 로그인이 필요한 서비스 이용에 어려움이 있을 수 있습니다.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>10. 개인정보보호를 위한 기술적 및 관리적 대책</h2>
        <p className={styles.text}>
          회사는 회원의 개인정보를 취급함에 있어 개인정보가 분실, 도난, 유출, 변조 또는 훼손되지 않도록 안전성 확보를 위하여 다음과 같은 기술적·관리적 대책을 강구하고 있습니다.
        </p>

        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: '15px 0 5px 0' }}>1) 기술적 대책</h3>
        <ul className={styles.list}>
          <li><strong>비밀번호 암호화:</strong> 회원의 비밀번호는 일방향 암호화되어 저장 및 관리되고 있어, 본인만이 알 수 있으며 개인정보의 확인 및 변경도 비밀번호를 알고 있는 본인에 의해서만 가능합니다.</li>
          <li><strong>통신 구간 암호화:</strong> 개인정보를 전송할 때에는 SSL(Secure Socket Layer) 등의 암호화 통신 구간을 통해 안전하게 전송합니다.</li>
          <li><strong>시스템 보안:</strong> 해킹이나 컴퓨터 바이러스 등에 의한 개인정보 유출 및 훼손을 막기 위하여 보안 프로그램을 설치하고 주기적으로 갱신·점검하고 있습니다.</li>
        </ul>

        <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: '15px 0 5px 0' }}>2) 관리적 대책</h3>
        <ul className={styles.list}>
          <li><strong>취급 직원의 최소화:</strong> 개인정보를 취급하는 직원을 최소한으로 제한하고 담당 직원에 대한 수시 교육을 통하여 본 정책의 준수를 강조하고 있습니다.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>11. 개인정보 보호 책임자</h2>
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
        <h2 className={styles.sectionTitle}>12. 권익 침해 구제방법</h2>
        <p className={styles.text}>
          정보주체는 개인정보침해로 인한 구제를 받기 위하여 개인정보분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에 분쟁해결이나 상담 등을 신청할 수 있습니다.
        </p>
        <ul className={styles.list}>
          <li>개인정보침해신고센터 (privacy.kisa.or.kr / 국번없이 118)</li>
          <li>개인정보분쟁조정위원회 (www.kopico.go.kr / 1833-6972)</li>
          <li>대검찰청 사이버수사과 (www.spo.go.kr / 국번없이 1301)</li>
          <li>경찰청 사이버수사국 (ecrm.cyber.go.kr / 국번없이 182)</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>13. 고지의 의무</h2>
        <p className={styles.text}>
          ① 회사가 개인정보처리방침을 개정하는 경우, 개정 최소 7일 전부터 앱 내 공지사항 또는 이메일을 통해 변경 내용과 시행 일자를 고지합니다.
        </p>
        <p className={styles.text}>
          ② 다만, 수집하는 개인정보의 항목, 이용목적의 변경 등 이용자 권리의 중대한 변경이 발생할 경우에는 최소 30일 전에 고지합니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>14. 시행일</h2>
        <p className={styles.text}>
          본 개인정보 처리방침은 2025년 12월 18일부터 시행됩니다.
        </p>
      </section>
    </div>
  )

  const v1_1Content = (
    <div>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>1. 개요</h2>
        <p className={styles.text}>
          마이홈벳AI(이하 "서비스")는 마이홈벳(이하 "회사")에서 제공하는 반려동물 상담 및 콘텐츠 서비스입니다. 회사는 회원의 개인정보를 보호하기 위해 최선을 다하며, 본 개인정보 처리방침(이하 "방침")은 서비스 이용 과정에서 회사가 수집, 사용, 공유하는 개인정보의 처리 방식에 대해 설명합니다.
          본 방침은 반려동물 진료기록 연동 서비스, AI 모델 학습 활용, 펫보험 연계 서비스에 적용되는 추가 처리 사항을 포함합니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>2. 적용 범위</h2>
        <p className={styles.text}>
          본 방침은 서비스 이용과 관련하여 회사가 수집하는 모든 개인정보에 적용됩니다.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>3. 개인정보 수집 항목 및 이용 목적</h2>
        <p className={styles.text}>회사는 다음과 같이 개인정보를 수집하고 있습니다.</p>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>구분</th>
                <th>수집 항목</th>
                <th>수집 및 이용 목적</th>
                <th>보유 및 이용 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>회원 가입 (필수)</strong></td>
                <td>이메일, 비밀번호, 이름, 휴대전화번호, (소셜로그인 시) SNS 고유 식별값</td>
                <td>회원제 서비스 제공, 본인 확인, 약관 동의 확인</td>
                <td>회원 탈퇴 시까지</td>
              </tr>
              <tr>
                <td><strong>진료기록 관리 (선택)</strong></td>
                <td>병원명, 진료일자, 진료내역 일체, 반려동물 기본정보, 병명·증상, 치료내용, 처방약, 검사결과, 수의사 소견</td>
                <td>오프라인 진료기록 등록·관리, AI 건강 리포트 분석 및 복약 알림 제공</td>
                <td>회원 탈퇴 시까지 (탈퇴 후 5년 보관)</td>
              </tr>
              <tr>
                <td><strong>AI 모델 학습 (선택)</strong></td>
                <td>비식별화된 진료기록 (진단명, 증상, 처방 패턴 등)</td>
                <td>AI 건강 분석 모델 성능 향상 (집합 통계 형태 활용)</td>
                <td>학습 완료 후 원본 삭제</td>
              </tr>
              <tr>
                <td><strong>펫보험 연계 (선택)</strong></td>
                <td>진단명, 치료 내역, 처방 이력, 반려동물 기본정보(종·나이·성별)</td>
                <td>제휴 펫보험사 서비스 가입·심사 지원</td>
                <td>보험사 제공 후 보험사 보유 기간에 따름</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>4. 개인정보의 보유 및 이용기간</h2>
        <p className={styles.text}>① 회사는 법령에 따른 기간 또는 정보주체로부터 기동의받은 보유·이용기간 내에서 개인정보를 처리·보유합니다.</p>
        <ul className={styles.list}>
          <li><strong>회원 가입 및 관리:</strong> 회원 탈퇴 시까지 (단, 부정 가입 방지를 위해 탈퇴 후 30일간 보관)</li>
          <li><strong>진료기록:</strong> 회원 탈퇴 후 5년 보관 후 파기 (단, 서비스 이용 중 동의 철회 시 즉시 파기)</li>
          <li><strong>전자상거래법 등 관계 법령에 따른 보관:</strong> 계약/청약철회(5년), 대금결제/공급(5년), 소비자 불만/분쟁(3년)</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>5. 개인정보 파기 절차 및 방법</h2>
        <p className={styles.text}>회사는 목적 달성 후 개인정보를 복구 및 재생할 수 없는 기술적 방법을 사용하여 완전히 삭제하거나 분쇄/소각하여 파기합니다. 특히 동물병원 연동 진료기록은 AES-256 암호화 삭제 후 복구 불가 처리합니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>6. 개인정보의 제3자 제공</h2>
        <p className={styles.text}>회사는 정보주체의 동의 또는 법률의 특별한 규정이 있는 경우에만 개인정보를 제3자에게 제공합니다.</p>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>제공받는 자</th>
                <th>이용 목적</th>
                <th>제공 항목</th>
                <th>보유 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>선택한 동물병원</td>
                <td>진료기록 발급 및 기록 송부</td>
                <td>성명, 연락처, 반려동물 정보</td>
                <td>병원 업무 목적 달성 시까지</td>
              </tr>
              <tr>
                <td>선택한 제휴 펫보험사</td>
                <td>펫보험 가입 심사 및 청구 처리</td>
                <td>진단명, 치료 내역, 처방 이력 등</td>
                <td>보험 계약 유지 + 5년</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>6-1. AI 모델 학습 활용</h2>
        <p className={styles.text}>회사는 회원의 별도 선택 동의를 받은 경우에 한하여 진료기록을 비식별화 처리(k-익명성 기법 등) 후 AI 모델 학습에 활용합니다. 동의 철회 시 신규 학습에는 활용되지 않습니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>6-3. 진료기록 국외 이전</h2>
        <p className={styles.text}>진료기록 연동 서비스 이용 시 아래 수탁사로 데이터를 이전하여 처리합니다.</p>
        <ul className={styles.list}>
          <li><strong>Supabase Inc. (미국/싱가포르):</strong> 데이터베이스 저장 및 관리 (탈퇴 시까지)</li>
          <li><strong>Google LLC (미국):</strong> AI 건강 리포트 분석 (분석 완료 시 즉시 삭제)</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>8. 이용자 권리와 행사방법</h2>
        <p className={styles.text}>회원은 개인정보 열람·정정, 탈퇴(동의 철회) 외에도 다음 권리를 행사할 수 있습니다.</p>
        <ul className={styles.list}>
          <li><strong>진료기록 열람 및 전송 요구:</strong> 보관 중인 기록의 열람 또는 타 서비스로의 이동 요청</li>
          <li><strong>처리 정지권:</strong> 진료기록 가공 및 처리의 일시 중단 요청</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>10. 기술적·관리적 보호 대책</h2>
        <p className={styles.text}>회사는 진료기록 암호화(AES-256), TLS 1.3 통신 구간 암호화, 접근 로그 정기 감사 및 관리 시스템 최소 인원 운영 등 최고 수준의 보안 대책을 시행하고 있습니다.</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>11. 개인정보 보호 책임자</h2>
        <div className={styles.contactBox}>
          <p><strong>개인정보 보호 책임자:</strong> 이동근 (moveroot@myhomevet.ai)</p>
          <p><strong>진료기록 전용 문의:</strong> privacy@myhomevet.ai</p>
          <p><strong>전화:</strong> 070-7954-2252</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>14. 시행일</h2>
        <p className={styles.text}>
          본 개인정보처리방침(V1.1)은 2026년 4월 1일부터 시행됩니다.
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
                <td>진료기록 연동 서비스 출시에 따른 수집 항목 및 목적 구체화, 펫보험 연계/AI 학습 활용/국외 이전 조항 신설</td>
              </tr>
              <tr>
                <td>V1.0</td>
                <td>2025-12-18</td>
                <td>개인정보처리방침 최초 제정</td>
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
      title: '개인정보처리방침',
      content: v1_1Content
    },
    {
      id: 'v1.0',
      version: '1.0',
      date: '2025-12-18',
      title: '개인정보처리방침',
      content: v1_0Content
    }
  ]

  return <TermsViewer versions={versions} pageTitle="개인정보처리방침" />
}
