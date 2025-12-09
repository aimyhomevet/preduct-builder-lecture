'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import styles from './TesterPopup.module.css'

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
        <div className={styles.overlay} onClick={handleClick}>
            <div className={styles.content}>
                <h3 className={styles.title}>
                    마이홈벳AI
                    <br />
                    알파테스터 모집 🚀
                </h3>
                <p className={styles.description}>
                    AI 수의사와 함께하는 건강관리!
                    <br />
                    지금 바로 참여하고 선물도 받아가세요.
                </p>
            </div>
            <div className={styles.footer}>
                <button className={styles.closeOption} onClick={handleDontShowToday}>
                    오늘 하루 안 보기
                </button>
                <button className={styles.closeButton} onClick={handleClose}>
                    닫기
                </button>
            </div>
        </div>
    )
}
