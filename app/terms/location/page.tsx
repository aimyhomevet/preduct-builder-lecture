import Link from 'next/link'
import styles from './page.module.css'

export default function LocationTermsPage() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>위치기반서비스 이용약관</h1>
                <p className={styles.lastUpdated}>최종 수정일: 2025년 12월 18일</p>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>제1조 (목적)</h2>
                    <p className={styles.text}>
                        본 약관은 회원(서비스 이용자)이 마이홈벳 (이하 "회사")가 제공하는 위치기반서비스를 이용함에 있어 회사와 회원의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>제2조 (약관의 효력 및 변경)</h2>
                    <p className={styles.text}>
                        본 약관은 서비스를 신청한 고객 또는 개인위치정보주체가 본 약관에 동의하고 회사가 정한 소정의 절차에 따라 서비스의 이용자로 등록함으로써 효력이 발생합니다.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>제3조 (서비스의 내용)</h2>
                    <p className={styles.text}>
                        회사는 위치정보사업자로부터 위치정보를 전달받아 아래와 같은 위치기반서비스를 제공합니다.
                    </p>
                    <ol className={styles.list}>
                        <li><strong>동물병원 검색:</strong> 회원의 현재 위치를 기준으로 반경 내 가까운 동물병원의 위치 및 정보를 제공합니다.</li>
                        <li><strong>길찾기 연동:</strong> 선택한 동물병원까지의 경로 안내를 위해 외부 지도 앱(네어버 지도, 카카오맵 등)과 연동할 수 있습니다.</li>
                    </ol>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>제4조 (위치정보의 보유목적 및 보유기간)</h2>
                    <p className={styles.text}>
                        회사는 위치기반서비스를 제공하기 위해 필요한 최소한의 기간 동안 개인위치정보를 보유 및 이용합니다.
                    </p>
                    <ul className={styles.list}>
                        <li><strong>보유목적:</strong> 일회성 위치확인 서비스 제공 (주변 병원 검색)</li>
                        <li><strong>보유기간:</strong> 서비스 제공 목적 달성(검색 완료) 즉시 파기하는 것을 원칙으로 합니다. 단, '위치정보의 보호 및 이용 등에 관한 법률' 제16조 제2항에 따라 위치정보 이용·제공사실 확인자료(로그)는 6개월 이상 보관합니다.</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>제5조 (개인위치정보주체의 권리)</h2>
                    <p className={styles.text}>
                        회원은 언제든지 개인위치정보의 수집, 이용 또는 제공의 일시 중지나 동의 철회를 요구할 수 있습니다.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>제6조 (위치정보관리책임자)</h2>
                    <p className={styles.text}>
                        회사의 위치정보관리책임자는 다음과 같습니다.
                    </p>
                    <div className={styles.contactBox}>
                        <p><strong>위치정보 관리 책임자</strong></p>
                        <p>성명: 이동근</p>
                        <p>직위: 개인정보 보호책임자</p>
                        <p>연락처: 070-7954-2252 / moveroot@myhomevet.ai</p>
                    </div>
                </section>

                <div className={styles.backButton}>
                    <Link href="/">홈으로 돌아가기</Link>
                </div>
            </div>
        </div>
    )
}
