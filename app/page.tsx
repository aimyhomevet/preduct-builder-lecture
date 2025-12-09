import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import ServiceFeature from '@/components/ServiceFeature'
import HospitalSearchSection from '@/components/HospitalSearchSection'
import Footer from '@/components/Footer'
import ScrollSnap from '@/components/ScrollSnap'
import TesterPopup from '@/components/TesterPopup'

const services = [
  {
    id: 1,
    title: 'AI 건강 상담',
    subtitle: '24시간 언제나, 전문 수의사 수준의 상담',
    description: '궁금한 게 생기면 바로 물어보세요!\nAI가 반려동물의 증상을 분석하고\n초기 진단과 조치 방법을 알려드립니다.',
    highlight: '무료 상담으로 더 빠르게,\n프리미엄 상담으로 더 정확하게 상담하세요.',
    iconName: 'ai',
    bgColor: 'var(--bg-color)',
    textColor: 'var(--text-primary)'
  },
  {
    id: 2,
    title: '병원 예약',
    subtitle: '원하는 시간에, 가까운 병원 예약',
    description: '내 반려동물을 잘 아는 병원을 찾아\n원하는 날짜와 시간에 예약하세요.',
    highlight: '예약 확인 알림부터 진료 전 안내까지!\n모든 과정을 한 번에 관리합니다.',
    iconName: 'calendar',
    bgColor: 'var(--surface-color)',
    textColor: 'var(--text-primary)'
  },
  {
    id: 3,
    title: '병원 찾기',
    subtitle: '내 주변 최고의 수의사와 병원을 찾아드려요',
    description: '거리순, 평점순, 후기순으로\n나에게 딱 맞는 병원을 찾아보세요.',
    highlight: '실시간 예약 가능 여부 확인부터\n병원 정보와 리뷰까지 한눈에!',
    iconName: 'search',
    bgColor: 'var(--bg-color)',
    textColor: 'var(--text-primary)'
  },
  {
    id: 4,
    title: '반려동물 건강 관리',
    subtitle: '한 곳에서 모든 것을 체계적으로 관리하세요',
    description: '체중 기록부터 건강 점수까지,\n반려동물의 모든 건강 정보를\n한눈에 확인하고 관리하세요.',
    highlight: '건강 변화 추이를 그래프로 확인하고\n예방 접종 일정도 놓치지 마세요.',
    iconName: 'health',
    bgColor: 'var(--surface-color)',
    textColor: 'var(--text-primary)'
  },
  {
    id: 5,
    title: '진료 기록 관리',
    subtitle: '차트 업로드만으로 자동으로 정리해드려요',
    description: '병원에서 받은 진료 차트를\n사진으로 찍어 업로드하면 끝!',
    highlight: 'AI가 자동으로 정보를 추출하고\n체계적으로 정리해드립니다.\n과거 진료 내역도 언제든 쉽게 확인하세요.',
    iconName: 'records',
    bgColor: 'var(--bg-color)',
    textColor: 'var(--text-primary)'
  },
  {
    id: 6,
    title: '건강 알림',
    subtitle: '중요한 일정을 절대 놓치지 않도록',
    description: '예방 접종, 건강검진, 약 복용 시간까지\n반려동물의 모든 건강 일정을\n알림으로 받아보세요.',
    highlight: '맞춤형 건강 리포트도 매주 제공합니다.',
    iconName: 'alert',
    bgColor: 'var(--surface-color)',
    textColor: 'var(--text-primary)'
  }
]

export default function Home() {
  return (
    <>
      <TesterPopup />
      <ScrollSnap />
      <Header />
      <main>
        <HeroSection />
        {services.map((service, index) => (
          <ServiceFeature
            key={service.id}
            title={service.title}
            subtitle={service.subtitle}
            description={service.description}
            highlight={service.highlight}
            iconName={service.iconName}
            bgColor={service.bgColor}
            textColor={service.textColor}
            isReversed={index % 2 !== 0}
          />
        ))}
        <HospitalSearchSection />
        <Footer />
      </main>
    </>
  )
}

