'use client';

import { useEffect, useState } from 'react';

const IOS_URL = 'https://apps.apple.com/kr/app/id6755521032';
const AOS_URL = 'https://play.google.com/store/apps/details?id=ai.myhomevet.app';

export default function StartRedirect() {
  const [deviceType, setDeviceType] = useState<'ios' | 'android' | 'desktop' | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(true);

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;

    let detected: 'ios' | 'android' | 'desktop' = 'desktop';

    if (/android/i.test(userAgent)) {
      detected = 'android';
      window.location.href = AOS_URL;
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      detected = 'ios';
      window.location.href = IOS_URL;
    } else {
      detected = 'desktop';
      setIsRedirecting(false);
    }

    setDeviceType(detected);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 font-noto overflow-hidden text-white">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/10 blur-[120px] rounded-full animate-meshFloat" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-accent-blue/10 blur-[120px] rounded-full animate-meshFloat" style={{ animationDelay: '-10s' }} />
      </div>

      <div className="relative z-10 w-full max-w-lg text-center">
        <div className="mb-12 animate-slideIn">
          <div className="inline-block mb-6 p-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
             <img src="/favicon-32x32.png" alt="MyHomeVet Logo" className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">
            마이홈벳 <span className="text-primary italic">앱 다운로드</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium max-w-sm mx-auto leading-tight">
            {isRedirecting 
              ? '최적의 앱스토어로 이동하고 있습니다...' 
              : '세상 모든 반려동물이 건강하게 살 수 있도록.'}
          </p>
        </div>

        <div className="grid gap-5 w-full animate-slideIn" style={{ animationDelay: '0.1s' }}>
          {/* iOS Card */}
          <a
            href={IOS_URL}
            className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-xl ${
                deviceType === 'ios' ? 'ring-2 ring-primary bg-white/10' : ''
            }`}
          >
            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-white shadow-xl group-hover:bg-primary/20 transition-colors">
                <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .76-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.24-2.02 1.1-3.15-1.03.04-2.28.67-3.02 1.52-.66.76-1.23 1.93-1.07 3.02 1.14.09 2.3-.59 2.99-1.39Z" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Available on</p>
                <p className="text-xl sm:text-2xl font-black text-white tracking-tight whitespace-nowrap">App Store</p>
              </div>
              <div className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </a>

          {/* Android Card */}
          <a
            href={AOS_URL}
            className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-xl ${
                deviceType === 'android' ? 'ring-2 ring-primary bg-white/10' : ''
            }`}
          >
            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-white shadow-xl group-hover:bg-primary/20 transition-colors shrink-0">
                <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91,3.34,2.39,3.84,2.15L13.69,12L3.84,21.85C3.34,21.61,3,21.09,3,20.5M16.81,15.12L18.77,16.11L21,15C21.63,14.65,22,13.97,22,13.25S21.63,11.85,21,11.5L18.77,10.39L16.81,11.38L15.11,13.08L16.81,14.78M15.11,10.92L16.81,9.22L5.27,2.44C5.03,2.31,4.77,2.25,4.5,2.25C4.23,2.25,4,2.31,3.74,2.44L15.11,13.81L15.11,10.92M15.11,15.11L3.74,26.48C4,26.61,4.23,26.67,4.5,26.67C4.77,26.67,5.03,26.61,5.27,26.48L16.81,17.28L15.11,15.58V15.11Z" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">Get it on</p>
                <p className="text-xl sm:text-2xl font-black text-white tracking-tight whitespace-nowrap">Google Play</p>
              </div>
              <div className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </a>
        </div>

        {/* Desktop QR Section */}
        {!isRedirecting && (
          <div className="mt-12 p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl animate-slideIn" style={{ animationDelay: '0.2s' }}>
            <p className="text-white text-xl font-bold mb-6">모바일로 스캔하여 설치하기</p>
            <div className="flex justify-center mb-6">
              <div className="p-5 bg-white rounded-[2rem] shadow-[0_0_50px_rgba(255,110,46,0.2)] flex items-center justify-center overflow-hidden">
                <img 
                  src="/qr-code.png" 
                  alt="Download QR Code" 
                  className="w-[140px] h-[140px] object-contain"
                />
              </div>
            </div>
            <p className="text-slate-200 text-sm font-medium leading-relaxed">
              QR 코드를 스캔하면<br/>
              <span className="text-primary font-bold">기기에 맞는 스토어</span>로 자동 연결됩니다.
            </p>
          </div>
        )}

        <div className="mt-16 animate-slideIn" style={{ animationDelay: '0.4s' }}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 bg-white/5 text-slate-300 text-sm font-bold backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            자동으로 스토어를 찾고 있습니다
          </div>
        </div>
      </div>

      {/* Footer info */}
      <footer className="fixed bottom-8 text-slate-500 text-[10px] font-black tracking-[0.4em] uppercase">
        MyHomeVet Premium Experience
      </footer>
    </div>
  );
}
