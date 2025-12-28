'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function TesterPopup() {
    const [isVisible, setIsVisible] = useState(false)
    const router = useRouter()

    useEffect(() => {
        const checkVisibility = () => {
            const hideUntil = localStorage.getItem('hideTesterPopup')
            if (hideUntil) {
                const today = new Date().toDateString()
                if (hideUntil === today) {
                    return false
                }
            }
            return true
        }

        // 약간의 딜레이를 주어 자연스럽게 뜨도록 함
        const timer = setTimeout(() => {
            if (checkVisibility()) {
                setIsVisible(true)
            }
        }, 1000)

        return () => clearTimeout(timer)
    }, [])

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation()
        setIsVisible(false)
    }

    const handleDontShowToday = (e: React.MouseEvent) => {
        e.stopPropagation()
        const today = new Date().toDateString()
        localStorage.setItem('hideTesterPopup', today)
        setIsVisible(false)
    }

    const handleClick = () => {
        router.push('/tester')
    }

    if (!isVisible) return null

    return (
        <div
            className="fixed bottom-4 md:bottom-6 left-4 md:left-auto md:right-6 w-[calc(100%-32px)] md:w-[380px] bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.12)] z-50 overflow-hidden border border-black/10 animate-slideIn cursor-pointer"
            onClick={handleClick}
        >
            <div className="p-6 cursor-pointer">
                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
                    마이홈벳AI
                    <br />
                    알파테스터 모집 🚀
                </h3>
                <p className="text-[15px] text-gray-600 leading-relaxed m-0">
                    AI 수의사와 함께하는 건강관리!
                    <br />
                    지금 바로 참여하고 선물도 받아가세요.
                </p>
            </div>
            <div className="px-6 py-3 bg-gray-50 flex justify-between items-center border-t border-black/5">
                <button
                    className="flex items-center gap-2 text-[13px] text-gray-600 cursor-pointer bg-transparent border-none p-0 hover:text-gray-800"
                    onClick={handleDontShowToday}
                >
                    오늘 하루 안 보기
                </button>
                <button
                    className="text-[13px] text-gray-400 bg-transparent border-none cursor-pointer py-1 px-2 -mr-2 transition-colors hover:text-gray-800"
                    onClick={handleClose}
                >
                    닫기
                </button>
            </div>
        </div>
    )
}
