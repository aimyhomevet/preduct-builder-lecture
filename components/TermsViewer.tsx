'use client'

import { useState } from 'react'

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
        <div className="w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 flex-wrap gap-5">
                {pageTitle && <h1 className="text-2xl md:text-[28px] font-bold text-gray-900 m-0">{pageTitle}</h1>}
                <div className="relative inline-block w-full md:w-auto md:min-w-[340px]">
                    <button
                        className="w-full px-4 py-3 text-base font-medium text-gray-900 bg-white border border-gray-300 rounded-lg cursor-pointer text-left flex justify-between items-center transition-all hover:border-gray-500 focus:outline-none focus:border-gray-900"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span>{selectedVersion ? formatLabel(selectedVersion) : '버전 선택'}</span>
                        <span className={`text-xs transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
                    </button>

                    {isOpen && (
                        <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 overflow-hidden max-h-[300px] overflow-y-auto">
                            {versions.map((v) => (
                                <button
                                    key={v.id}
                                    className={`w-full px-4 py-3 text-[15px] bg-transparent border-none text-left cursor-pointer transition-colors hover:bg-gray-100 ${v.id === selectedVersionId ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-900'
                                        }`}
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

            <div className="mt-5">
                {selectedVersion?.content}
            </div>
        </div>
    )
}
