'use client';

import { motion } from 'framer-motion';
import { Check, Smartphone, RefreshCw } from 'lucide-react';
import styles from './signup-success.module.css';

export default function SignupSuccessPage() {
    return (
        <div className={styles.container}>
            {/* Background Animated Blobs */}
            <div className={styles.backgroundOverlay}>
                <div className={styles.blob + ' ' + styles.blob1}></div>
                <div className={styles.blob + ' ' + styles.blob2}></div>
            </div>

            {/* Main Card Content */}
            <motion.div
                className={`${styles.card} glass-panel`}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className={styles.iconWrapper}>
                    <motion.div
                        className={styles.iconCircle}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 20,
                            delay: 0.3
                        }}
                    >
                        <Check size={48} color="#FF6E2E" strokeWidth={3} />
                    </motion.div>
                </div>

                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    회원가입 완료!
                </motion.h1>

                <motion.p
                    className={styles.message}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                >
                    마이홈벳 가족이 되신 것을 환영합니다.<br />
                    더 나은 서비스 경험을 위해<br />
                    <span className={styles.highlight}>앱을 다시 실행</span>해주세요.
                </motion.p>

                <motion.div
                    className={styles.restartBox}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                        <RefreshCw size={24} className={styles.restartIcon} />
                    </motion.div>
                    <span className={styles.restartText}>앱에서 다시 로그인해주세요.</span>
                </motion.div>
            </motion.div>
        </div>
    );
}
