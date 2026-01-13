import styles from './page.module.css'
import MapImage from '@/components/MapImage'

export default function TesterPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>앱 공개 테스터 모집</h1>
        <p className={styles.subtitle}>마이홈벳AI를 먼저 경험하고 소중한 피드백을 주세요!</p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>서비스 소개</h2>
          <p className={styles.text}>
            반려동물의 증상을 입력하면 AI가 과거 진료 기록을 기반으로 건강 코칭을 제공하고, 진료 내역서를 등록하면 자동 분석해 관리하는 반려동물 건강 관리 플랫폼입니다.
          </p>
          <p className={styles.text}>
            체중·BCS 이력 추적, 기저질환·걱정 질환 관리, 진료 기록 통합 관리 등 반려동물의 건강 정보를 체계적으로 관리할 수 있습니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>다운로드</h2>
          <div className={styles.downloadButtons}>
            <a
              href="https://s3.ap-northeast-2.amazonaws.com/www.nawaplay.com/myhomevet-ai/app-myhomevet-ai-debug_260113.apk"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.downloadButton}
            >
              <span className={styles.downloadIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.19,15.5L14.54,12.85L17.19,10.19L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" fill="#4285F4" />
                </svg>
              </span>
              <div>
                <div className={styles.downloadLabel}>Android</div>
                <div className={styles.downloadSubtext}>APK 다운로드 (ver 2026.01.13)</div>
              </div>
            </a>
            <a
              href="https://testflight.apple.com/join/XpD3uxum"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.downloadButton}
            >
              <span className={styles.downloadIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="#000000" />
                </svg>
              </span>
              <div>
                <div className={styles.downloadLabel}>iOS</div>
                <div className={styles.downloadSubtext}>TestFlight 참여 (ver 2026.01.13)</div>
              </div>
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>피드백 요청사항</h2>
          <p className={styles.text}>
            아래 항목에 대해 각각 30자 이상 자세하게 작성해 주시면 감사하겠습니다.
          </p>

          <div className={styles.feedbackBox}>
            <h3 className={styles.feedbackTitle}>1. 버그 신고</h3>
            <p className={styles.feedbackRequirement}>1개 이상 (선택)</p>
            <p className={styles.feedbackDescription}>
              발견하신 버그나 오류를 자세히 알려주세요. 발생 상황, 재현 방법, 스크린샷 등을 포함해 주시면 도움이 됩니다.
            </p>
          </div>

          <div className={styles.feedbackBox}>
            <h3 className={styles.feedbackTitle}>2. 개선사항</h3>
            <p className={styles.feedbackRequirement}>1개 이상 (선택)</p>
            <p className={styles.feedbackDescription}>
              사용하면서 불편했던 점이나 개선이 필요한 부분을 구체적으로 제안해 주세요. UI/UX, 기능, 성능 등 모든 영역의 의견을 환영합니다.
            </p>
          </div>

          <div className={styles.feedbackBox}>
            <h3 className={styles.feedbackTitle}>3. 기타 의견</h3>
            <p className={styles.feedbackRequirement}>1개 이상 (선택)</p>
            <p className={styles.feedbackDescription}>
              새로운 기능 제안, 아이디어, 또는 전반적인 서비스에 대한 의견을 자유롭게 남겨주세요.
            </p>
          </div>

          <div className={`${styles.feedbackBox} ${styles.highlightFeedbackBox}`}>
            <h3 className={styles.feedbackTitle}>4. 설문지 작성</h3>
            <p className={styles.feedbackRequirement} style={{ fontWeight: 800, fontSize: '15px' }}>필수</p>
            <p className={styles.feedbackDescription}>
              앱 사용 경험에 대한 설문지를 꼭 작성해 주세요. 여러분의 의견이 큰 도움이 됩니다.
              <br />
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeftQqWZThIudpUTebCEhCYAOmFmM6Ldv4YtXCouL2-A1qkeA/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.surveyButton}
              >
                지금 바로 설문 참여하기
              </a>
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>테스트 기간</h2>
          <div className={styles.periodBox}>
            <p className={styles.periodText}>
              <strong>사용일로부터 2025년 1월 19일까지</strong>
            </p>
            <p className={styles.periodSubtext}>
              피드백과 설문지는 기간내에 제출해 주시기 바랍니다.
            </p>
            <p className={styles.periodSubtext} style={{ marginTop: '12px', color: '#FF5A1A', fontWeight: 600 }}>
              ※ 테스트 기간 중 등록된 정보는 정식 출시 시 초기화됩니다.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>알파테스터 피드백 보상</h2>
          <div className={styles.rewardBox}>
            <div className={styles.rewardItem}>
              <div className={styles.rewardIcon}>☕</div>
              <div className={styles.rewardContent}>
                <h3 className={styles.rewardTitle}>지인 참여자</h3>
                <p className={styles.rewardDescription}>
                  커피 쿠폰 (1-2만원 상당, 카카오톡으로 전송)
                </p>
              </div>
            </div>
            <div className={styles.rewardItem}>
              <div className={styles.rewardIcon}>🏥</div>
              <div className={styles.rewardContent}>
                <h3 className={styles.rewardTitle}>병원 내방 고객</h3>
                <p className={styles.rewardDescription}>
                  진료비 할인 20%(1회 한정) 또는 영양제 제공
                </p>
                <p className={styles.rewardLocation}>
                  📍 김포24시힐동물의료센터 (김포 장기동)
                </p>
                <MapImage
                  title="김포24시힐동물의료센터"
                  imageUrl="/map-image.png"
                />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>피드백 제출 방법</h2>
          <p className={styles.text}>
            피드백은 앱내 <strong>더보기 &gt; 고객지원 &gt; 피드백</strong>을 이용해 주시기 바랍니다.
          </p>
        </section>
      </div>
    </div>
  )
}

