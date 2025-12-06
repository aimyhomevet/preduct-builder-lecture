'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './GoogleMap.module.css'

/**
 * 구글 지도 API 사용 안내:
 * 
 * 1. Google Cloud Console에서 API 키 발급 필요
 * 2. Maps JavaScript API 활성화 필요
 * 3. 환경변수: NEXT_PUBLIC_GOOGLE_MAP_API_KEY
 * 
 * 구글 클라우드 플랫폼:
 * https://console.cloud.google.com
 * 
 * 참고: 구글 지도는 월 $200 무료 크레딧 제공
 */

declare global {
  interface Window {
    google: any
    initMap?: () => void
  }
}

interface GoogleMapProps {
  latitude: number
  longitude: number
  title: string
  apiKey?: string
}

const NAVER_MAP_URL = 'https://map.naver.com/p/search/%EA%B9%80%ED%8F%AC24%EC%8B%9C%ED%9E%90%EB%8F%99%EB%AC%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0/place/37615257?c=15.00,0,0,0,dh&isCorrectAnswer=true&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202512070138&locale=ko&svcName=map_pcv5&searchText=%EA%B9%80%ED%8F%AC24%EC%8B%9C%ED%9E%90%EB%8F%99%EB%AC%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0'

export default function GoogleMap({ latitude, longitude, title, apiKey }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markerRef = useRef<any>(null)
  const infoWindowRef = useRef<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!apiKey || !mapRef.current) return

    // 이미 지도가 로드되어 있으면 재초기화하지 않음
    if (mapInstanceRef.current) return

    // 구글 지도 API 스크립트가 이미 로드되어 있는지 확인
    if (window.google && window.google.maps) {
      initMap()
      return
    }

    // 스크립트 로드
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`
    script.async = true
    script.defer = true

    script.onerror = () => {
      console.error('구글 지도 API 스크립트 로드 실패')
      setError('구글 지도 API를 불러올 수 없습니다. API 키 설정을 확인해주세요.')
    }

    // 전역 콜백 함수 설정
    window.initMap = () => {
      initMap()
    }

    document.head.appendChild(script)

    return () => {
      // Cleanup
      if (window.initMap) {
        delete window.initMap
      }
    }
  }, [apiKey, latitude, longitude, title])

  const initMap = () => {
    if (!mapRef.current || !window.google) return

    try {
      const position = { lat: latitude, lng: longitude }

      // 지도 생성
      const map = new window.google.maps.Map(mapRef.current, {
        center: position,
        zoom: 16,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      })

      mapInstanceRef.current = map

      // 마커 생성
      const marker = new window.google.maps.Marker({
        position: position,
        map: map,
        title: title,
      })

      markerRef.current = marker

      // 정보 창 생성
      const infoWindow = new window.google.maps.InfoWindow({
        content: `<div style="padding:10px;font-size:14px;font-weight:600;">${title}</div>`,
      })

      infoWindowRef.current = infoWindow

      // 마커 클릭 이벤트
      marker.addListener('click', () => {
        if (infoWindow.getMap()) {
          infoWindow.close()
        } else {
          infoWindow.open(map, marker)
        }
      })

      // 초기 정보 창 표시
      infoWindow.open(map, marker)

      setError(null)
    } catch (error: any) {
      console.error('구글 지도 초기화 오류:', error)
      setError('지도를 불러오는 중 오류가 발생했습니다. API 키 설정을 확인해주세요.')
    }
  }

  if (!apiKey) {
    return (
      <div className={styles.mapFallback}>
        <p>지도를 표시하려면 구글 지도 API 키가 필요합니다.</p>
        <a 
          href={NAVER_MAP_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.mapLink}
        >
          📍 네이버 지도에서 위치 보기
        </a>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.mapFallback}>
        <p className={styles.errorMessage}>{error}</p>
        <div className={styles.errorGuide}>
          <p><strong>해결 방법:</strong></p>
          <ol>
            <li>Google Cloud Console 접속</li>
            <li>API 및 서비스 &gt; 사용자 인증 정보</li>
            <li>Maps JavaScript API 활성화 확인</li>
            <li>API 키 제한 설정 확인 (HTTP 리퍼러 제한 등)</li>
            <li>환경변수 <code>NEXT_PUBLIC_GOOGLE_MAP_API_KEY</code> 설정 확인</li>
          </ol>
        </div>
        <a 
          href={NAVER_MAP_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.mapLink}
        >
          📍 네이버 지도에서 위치 보기
        </a>
      </div>
    )
  }

  return (
    <div className={styles.mapContainer}>
      <div ref={mapRef} className={styles.map} />
      <div className={styles.mapFooter}>
        <a 
          href={NAVER_MAP_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.mapLink}
        >
          네이버 지도에서 크게 보기
        </a>
      </div>
    </div>
  )
}

