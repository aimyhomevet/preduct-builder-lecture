'use client'

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import clsx from 'clsx'

// 목업 데이터: 동물병원 목록
const mockHospitals = [
  {
    id: 1,
    name: '강남동물병원',
    address: '서울특별시 강남구 테헤란로 123',
    phone: '02-1234-5678',
    registeredCount: 1245,
    userCount: 856,
    lastUpdated: '2024-01-15'
  },
  {
    id: 2,
    name: '서초펫케어동물병원',
    address: '서울특별시 서초구 서초대로 456',
    phone: '02-2345-6789',
    registeredCount: 892,
    userCount: 623,
    lastUpdated: '2024-01-14'
  },
  {
    id: 3,
    name: '송파동물의료센터',
    address: '서울특별시 송파구 올림픽로 789',
    phone: '02-3456-7890',
    registeredCount: 1567,
    userCount: 1102,
    lastUpdated: '2024-01-16'
  },
  {
    id: 4,
    name: '강동24시동물병원',
    address: '서울특별시 강동구 천호대로 321',
    phone: '02-4567-8901',
    registeredCount: 2034,
    userCount: 1456,
    lastUpdated: '2024-01-17'
  },
  {
    id: 5,
    name: '마포동물병원',
    address: '서울특별시 마포구 홍대로 654',
    phone: '02-5678-9012',
    registeredCount: 678,
    userCount: 489,
    lastUpdated: '2024-01-13'
  },
  {
    id: 6,
    name: '용산펫클리닉',
    address: '서울특별시 용산구 한강대로 987',
    phone: '02-6789-0123',
    registeredCount: 1123,
    userCount: 789,
    lastUpdated: '2024-01-15'
  },
  {
    id: 7,
    name: '종로동물의료원',
    address: '서울특별시 종로구 세종대로 147',
    phone: '02-7890-1234',
    registeredCount: 1456,
    userCount: 1023,
    lastUpdated: '2024-01-16'
  },
  {
    id: 8,
    name: '중구동물병원',
    address: '서울특별시 중구 명동길 258',
    phone: '02-8901-2345',
    registeredCount: 934,
    userCount: 667,
    lastUpdated: '2024-01-14'
  }
]

interface Hospital {
  id: number
  name: string
  address: string
  phone: string
  registeredCount: number
  userCount: number
  lastUpdated: string
}

export default function HospitalSearchSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Hospital[]>([])
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const { elementRef, hasIntersected } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px',
    triggerOnce: true,
  })

  const filterHospitals = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase().trim()
    return mockHospitals.filter(
      (hospital) =>
        hospital.name.toLowerCase().includes(lowerQuery) ||
        hospital.address.toLowerCase().includes(lowerQuery)
    )
  }, [])

  // 자동검색 기능
  useEffect(() => {
    // 선택된 병원이 있으면 검색 결과를 표시하지 않음
    if (selectedHospital) {
      setSearchResults([])
      setShowResults(false)
      setIsSearching(false)
      return
    }

    if (searchQuery.trim() === '') {
      setSearchResults([])
      setShowResults(false)
      setIsSearching(false)
      return
    }

    setIsSearching(true)

    // 디바운싱: 300ms 후 검색 실행
    const timeoutId = setTimeout(() => {
      const filtered = filterHospitals(searchQuery)
      setSearchResults(filtered)
      setShowResults(true)
      setIsSearching(false)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchQuery, selectedHospital, filterHospitals])

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      resultsRef.current &&
      !resultsRef.current.contains(event.target as Node) &&
      searchInputRef.current &&
      !searchInputRef.current.contains(event.target as Node)
    ) {
      setSearchResults([])
      setShowResults(false)
    }
  }, [])

  // 검색 결과 외부 클릭 시 닫기
  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [handleClickOutside])

  const handleSelectHospital = useCallback((hospital: Hospital, event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault()
      event.stopPropagation()
    }
    // 먼저 검색 결과를 닫고
    setSearchResults([])
    setShowResults(false)
    setIsSearching(false)
    // 그 다음 선택된 병원 설정
    setSelectedHospital(hospital)
    setSearchQuery(hospital.name)
    // 입력 필드 포커스 해제
    setTimeout(() => {
      searchInputRef.current?.blur()
    }, 0)
  }, [])

  const handleClearSelection = useCallback(() => {
    setSelectedHospital(null)
    setSearchQuery('')
    setSearchResults([])
    setShowResults(false)
    searchInputRef.current?.focus()
  }, [])

  const memoizedResults = useMemo(() => searchResults, [searchResults])

  return (
    <section
      id="hospital-search"
      ref={elementRef as React.RefObject<HTMLElement>}
      className={clsx(
        "min-h-screen py-20 flex items-center justify-center relative overflow-hidden bg-background text-text-primary snap-start snap-always transition-all duration-1000 ease-out",
        hasIntersected ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
      data-scroll-snap
      aria-labelledby="hospital-search-title"
    >
      <div className="max-w-[800px] w-full mx-auto px-5 relative z-10 text-center">
        <h2 id="hospital-search-title" className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tighter text-text-primary">동물병원 검색</h2>
        <p className="text-lg md:text-xl text-text-secondary mb-12">
          동물병원을 검색하여 등록된 진료내역서와 사용자 정보를 확인하세요
        </p>

        <div className="relative max-w-[600px] mx-auto">
          <div className="relative">
            <input
              ref={searchInputRef}
              type="text"
              className="w-full px-6 py-4 rounded-full border border-gray-200 shadow-lg text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-gray-400 bg-surface text-text-primary pl-6 pr-12"
              placeholder="동물병원 이름 또는 주소를 입력하세요"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="동물병원 검색 입력"
              aria-describedby="search-description"
              aria-expanded={showResults && searchResults.length > 0}
              aria-controls="search-results"
              onFocus={() => {
                if (selectedHospital) {
                  setSelectedHospital(null)
                }
                if (searchQuery.trim() && !selectedHospital) {
                  const filtered = filterHospitals(searchQuery)
                  setSearchResults(filtered)
                  setShowResults(true)
                }
              }}
            />
            {searchQuery && (
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
                onClick={handleClearSelection}
                aria-label="검색어 지우기"
              >
                <span aria-hidden="true" className="block w-4 h-4 leading-none text-xl">×</span>
              </button>
            )}
            {isSearching && (
              <div className="absolute right-12 top-1/2 -translate-y-1/2 text-sm text-primary" role="status" aria-live="polite">
                검색 중...
              </div>
            )}
          </div>

          {showResults && memoizedResults.length > 0 && !selectedHospital && (
            <div
              ref={resultsRef}
              id="search-results"
              className="absolute top-full left-0 right-0 mt-4 bg-surface rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-20 max-h-[400px] overflow-y-auto"
              role="listbox"
              aria-label="검색 결과"
            >
              {memoizedResults.map((hospital) => (
                <div
                  key={hospital.id}
                  className="p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer text-left transition-colors"
                  onClick={(e) => handleSelectHospital(hospital, e)}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    handleSelectHospital(hospital, e)
                  }}
                >
                  <div className="font-bold text-text-primary text-lg mb-1">{hospital.name}</div>
                  <div className="text-text-secondary text-sm mb-2">{hospital.address}</div>
                  <div className="text-xs text-primary font-medium bg-primary/10 inline-block px-2 py-1 rounded">
                    등록 건수: {hospital.registeredCount.toLocaleString()}건
                  </div>
                </div>
              ))}
            </div>
          )}

          {showResults && searchQuery && searchResults.length === 0 && !isSearching && !selectedHospital && (
            <div className="absolute top-full left-0 right-0 mt-4 bg-surface rounded-2xl shadow-xl border border-gray-100 p-6 text-text-secondary z-20">No Search Results</div>
          )}
        </div>

        {selectedHospital && (
          <div className="mt-8 bg-surface rounded-3xl shadow-2xl p-8 border border-gray-100 text-left relative overflow-hidden animate-[fadeIn_0.5s_ease-out]">
            <div className="flex justify-between items-start mb-6 pb-6 border-b border-gray-100">
              <h3 className="text-2xl font-bold text-text-primary">{selectedHospital.name}</h3>
              <button className="text-gray-400 hover:text-gray-600 transition-colors p-1" onClick={handleClearSelection}>
                <span className="text-2xl leading-none">×</span>
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <span className="text-sm font-semibold text-text-secondary w-20 flex-shrink-0">주소</span>
                <span className="text-text-primary font-medium">{selectedHospital.address}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <span className="text-sm font-semibold text-text-secondary w-20 flex-shrink-0">전화번호</span>
                <span className="text-text-primary font-medium">{selectedHospital.phone}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-100 bg-gray-50/50 rounded-2xl p-4">
                <div className="text-center p-2">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {selectedHospital.registeredCount.toLocaleString()}
                  </div>
                  <div className="text-xs text-text-secondary font-medium">등록된 진료내역서</div>
                </div>
                <div className="text-center p-2 border-t md:border-t-0 md:border-l border-gray-200">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {selectedHospital.userCount.toLocaleString()}
                  </div>
                  <div className="text-xs text-text-secondary font-medium">사용자 수</div>
                </div>
                <div className="text-center p-2 border-t md:border-t-0 md:border-l border-gray-200">
                  <div className="text-lg font-bold text-text-primary mb-1 mt-1">
                    {selectedHospital.lastUpdated}
                  </div>
                  <div className="text-xs text-text-secondary font-medium">최종 업데이트</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
