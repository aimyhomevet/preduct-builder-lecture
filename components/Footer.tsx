export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1A1A1A] to-[#2C2C2C] text-[#CCCCCC] py-[50px] px-[20px] md:pt-[80px] md:px-[40px] relative overflow-hidden" role="contentinfo">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-[40px] md:gap-[60px] mb-[40px] md:mb-[50px] pb-[40px] md:pb-[50px] border-b border-[#444444]">
          <div className="max-w-[300px]">
            <h3 className="text-2xl md:text-[32px] font-extrabold mb-4 tracking-tighter bg-gradient-to-br from-white to-primary bg-clip-text text-transparent">
              MyHomeVet
            </h3>
            <p className="text-[16px] leading-[1.6] text-[#AAAAAA]">
              반려동물 건강이 식지 않도록
            </p>
          </div>

          <nav className="grid grid-cols-1 md:grid-cols-2 gap-[32px] md:gap-[40px]" aria-label="푸터 네비게이션">
            <div className="flex flex-col">
              <h4 className="text-[16px] md:text-[18px] font-semibold text-white mb-[16px] md:mb-[20px] tracking-tight">MyHomeVet</h4>
              <ul className="list-none flex flex-col gap-[12px]">
                <li>
                  <a href="#hospital-search" aria-label="앱 다운로드" className="text-[#CCCCCC] text-[15px] transition-all duration-200 inline-block relative hover:text-primary hover:translate-x-1 group">
                    앱 다운로드
                    <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col">
              <h4 className="text-[16px] md:text-[18px] font-semibold text-white mb-[16px] md:mb-[20px] tracking-tight">서비스</h4>
              <ul className="list-none flex flex-col gap-[12px]">
                {['AI 건강 상담', '병원 예약', '병원 찾기', '반려동물 관리', '진료 기록', '건강 알림'].map((item, index) => {
                  const hrefs = ['#service-1', '#service-2', '#hospital-search', '#service-4', '#service-5', '#service-6'];
                  return (
                    <li key={index}>
                      <a href={hrefs[index]} aria-label={item} className="text-[#CCCCCC] text-[15px] transition-all duration-200 inline-block relative hover:text-primary hover:translate-x-1 group">
                        {item}
                        <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </nav>
        </div>

        <div className="text-[13px] leading-[1.8] text-[#999999]">
          <p className="font-semibold text-white mb-[12px] text-[14px]">주식회사 마이홈벳AI</p>
          <div className="flex flex-col md:flex-row flex-wrap gap-[6px] md:gap-[12px] mb-[8px]">
            <span>주소: 서울특별시 강서구 화곡로 416, 628호(등촌동, 가양역 더스카이밸리5차 지식산업센터)</span>
            <span>대표자명: 이동근</span>
            <span>사업자등록번호: 635-87-03634</span>
            <span>개인정보관리책임자: 이강호</span>
          </div>
          <div className="flex flex-col md:flex-row flex-wrap gap-[6px] md:gap-[12px] mb-[8px]">
            <a href="#" aria-label="사업자정보확인" className="text-[#CCCCCC] transition-colors duration-200 hover:text-primary">사업자정보확인</a>
            <span aria-hidden="true" className="hidden md:inline">|</span>
            <a href="/terms/policy" aria-label="이용약관" className="text-[#CCCCCC] transition-colors duration-200 hover:text-primary">이용약관</a>
            <span aria-hidden="true" className="hidden md:inline">|</span>
            <a href="/terms/privacy" aria-label="개인정보처리방침" className="text-[#CCCCCC] transition-colors duration-200 hover:text-primary">개인정보처리방침</a>
            <span aria-hidden="true" className="hidden md:inline">|</span>
            <a href="/terms/location" aria-label="위치기반서비스 이용약관" className="text-[#CCCCCC] transition-colors duration-200 hover:text-primary">위치기반서비스 이용약관</a>
            <span aria-hidden="true" className="hidden md:inline">|</span>
            <a href="/terms/marketing" aria-label="마케팅 수신 동의" className="text-[#CCCCCC] transition-colors duration-200 hover:text-primary">마케팅 수신 동의</a>
          </div>
          <div className="flex flex-col md:flex-row flex-wrap gap-[6px] md:gap-[12px] mb-[8px]">
            <span>고객센터: <a href="mailto:support@myhomevet.ai" aria-label="고객센터 이메일" className="text-[#CCCCCC] transition-colors duration-200 hover:text-primary">support@myhomevet.ai</a></span>
          </div>
        </div>
      </div>
    </footer>
  )
}
