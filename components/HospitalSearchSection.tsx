'use client'

import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import styles from './HospitalSearchSection.module.css'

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
      className={`${styles.section} ${hasIntersected ? styles.visible : ''}`} 
      data-scroll-snap
      aria-labelledby="hospital-search-title"
    >
      <div className={styles.container}>
        <h2 id="hospital-search-title" className={styles.title}>동물병원 검색</h2>
        <p className={styles.description}>
          동물병원을 검색하여 등록된 진료내역서와 사용자 정보를 확인하세요
        </p>

        <div className={styles.searchContainer}>
          <div className={styles.searchBox}>
            <input
              ref={searchInputRef}
              type="text"
              className={styles.searchInput}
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
                className={styles.clearButton} 
                onClick={handleClearSelection}
                aria-label="검색어 지우기"
              >
                <span aria-hidden="true">✕</span>
              </button>
            )}
            {isSearching && (
              <div className={styles.loading} role="status" aria-live="polite">
                검색 중...
              </div>
            )}
          </div>

          {showResults && memoizedResults.length > 0 && !selectedHospital && (
            <div 
              ref={resultsRef} 
              id="search-results"
              className={styles.results}
              role="listbox"
              aria-label="검색 결과"
            >
              {memoizedResults.map((hospital) => (
                <div
                  key={hospital.id}
                  className={styles.resultItem}
                  onClick={(e) => handleSelectHospital(hospital, e)}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    handleSelectHospital(hospital, e)
                  }}
                >
                  <div className={styles.resultName}>{hospital.name}</div>
                  <div className={styles.resultAddress}>{hospital.address}</div>
                  <div className={styles.resultInfo}>
                    등록 건수: {hospital.registeredCount.toLocaleString()}건
                  </div>
                </div>
              ))}
            </div>
          )}

          {showResults && searchQuery && searchResults.length === 0 && !isSearching && !selectedHospital && (
            <div className={styles.noResults}>검색 결과가 없습니다.</div>
          )}
        </div>

        {selectedHospital && (
          <div className={styles.detailCard}>
            <div className={styles.detailHeader}>
              <h3 className={styles.detailTitle}>{selectedHospital.name}</h3>
              <button className={styles.closeButton} onClick={handleClearSelection}>
                ✕
              </button>
            </div>
            <div className={styles.detailContent}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>주소</span>
                <span className={styles.detailValue}>{selectedHospital.address}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>전화번호</span>
                <span className={styles.detailValue}>{selectedHospital.phone}</span>
              </div>
              <div className={styles.detailStats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {selectedHospital.registeredCount.toLocaleString()}
                  </div>
                  <div className={styles.statLabel}>등록된 진료내역서</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {selectedHospital.userCount.toLocaleString()}
                  </div>
                  <div className={styles.statLabel}>사용자 수</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {selectedHospital.lastUpdated}
                  </div>
                  <div className={styles.statLabel}>최종 업데이트</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

