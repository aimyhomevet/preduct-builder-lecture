'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function MobileRedirectContent() {
    const searchParams = useSearchParams();
    const [status, setStatus] = useState('앱으로 이동 중입니다...');

    useEffect(() => {
        // 1. 기본 딥링크 URI 스킴 정의
        const appScheme = 'ai.myhomevet.app://reset-password';

        // 2. 현재 페이지의 쿼리 파라미터와 해시(#) 가져오기
        // Supabase는 인증 토큰을 쿼리 스트링(?) 또는 해시 프래그먼트(#)로 전달할 수 있습니다.
        const queryString = window.location.search;
        const hashString = window.location.hash;

        // 3. 최종 딥링크 생성
        // 기존 스킴에 쿼리와 해시를 그대로 붙여서 전달
        const deepLink = `${appScheme}${queryString}${hashString}`;

        console.log('Redirecting to:', deepLink);

        // 4. 리다이렉트 실행
        // 약간의 지연을 주어 사용자가 메시지를 볼 수 있게 하거나, 브라우저 처리 시간을 확보
        const timer = setTimeout(() => {
            window.location.href = deepLink;
        }, 500);

        // 5. 타임아웃 처리 (자동 이동 실패 시)
        const fallbackTimer = setTimeout(() => {
            setStatus('자동으로 이동하지 않으면 아래 버튼을 눌러주세요.');
        }, 3000);

        return () => {
            clearTimeout(timer);
            clearTimeout(fallbackTimer);
        };
    }, [searchParams]);

    const handleManualRedirect = () => {
        const appScheme = 'ai.myhomevet.app://reset-password';
        const queryString = window.location.search;
        const hashString = window.location.hash;
        const deepLink = `${appScheme}${queryString}${hashString}`;

        window.location.href = deepLink;
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
            <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg text-center">
                <div className="mb-6 flex justify-center">
                    {/* 앱 아이콘이나 로고가 있다면 여기에 추가 */}
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg
                            className="w-8 h-8 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                        </svg>
                    </div>
                </div>

                <h1 className="text-xl font-bold text-gray-900 mb-2">
                    비밀번호 재설정
                </h1>

                <p className="text-gray-600 mb-8 whitespace-pre-wrap">
                    {status}
                </p>

                <button
                    onClick={handleManualRedirect}
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    앱 열기
                </button>

                <p className="mt-6 text-xs text-gray-400">
                    마이홈벳AI
                </p>
            </div>
        </div>
    );
}

export default function MobileRedirectPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
            <MobileRedirectContent />
        </Suspense>
    );
}
