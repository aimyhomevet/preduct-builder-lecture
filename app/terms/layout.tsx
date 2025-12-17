'use client'

import React from 'react'
import styles from './termsLayout.module.css'

export default function TermsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {children}
            </div>
        </div>
    )
}
