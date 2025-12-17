'use client'

import { useState } from 'react'
import styles from './TermsViewer.module.css'

export interface TermsVersion {
    id: string
    version: string
    date: string
    title?: string
    content: React.ReactNode
}

interface TermsViewerProps {
    versions: TermsVersion[]
    pageTitle?: string
}

export default function TermsViewer({ versions, pageTitle }: TermsViewerProps) {
    // Default to the latest version (first in the array)
    const [selectedVersionId, setSelectedVersionId] = useState(versions[0]?.id)
    const [isOpen, setIsOpen] = useState(false)

    const selectedVersion = versions.find(v => v.id === selectedVersionId) || versions[0]

    const formatLabel = (v: TermsVersion) => {
        return `V${v.version} (시행일: ${v.date})`
    }

    return (
        <div className={styles.viewerContainer}>
            <div className={styles.header}>
                {pageTitle && <h1 className={styles.pageTitle}>{pageTitle}</h1>}
                <div className={styles.versionSelector}>
                    <button
                        className={styles.selectButton}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span>{selectedVersion ? formatLabel(selectedVersion) : '버전 선택'}</span>
                        <span className={`${styles.arrow} ${isOpen ? styles.open : ''}`}>▼</span>
                    </button>

                    {isOpen && (
                        <div className={styles.dropdown}>
                            {versions.map((v) => (
                                <button
                                    key={v.id}
                                    className={`${styles.option} ${v.id === selectedVersionId ? styles.selected : ''}`}
                                    onClick={() => {
                                        setSelectedVersionId(v.id)
                                        setIsOpen(false)
                                    }}
                                >
                                    {formatLabel(v)}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.contentContainer}>
                {selectedVersion?.content}
            </div>
        </div>
    )
}
