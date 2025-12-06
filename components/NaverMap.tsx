'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './NaverMap.module.css'

/**
 * 네이버 지도 API 사용 안내:
 * 
 * 1. 클라이언트 사이드 지도 표시 (현재 구현):
 *    - ncpKeyId만 필요
 *    - 환경변수: NEXT_PUBLIC_NAVER_MAP_CLIENT_ID
 * 
 * 2. 서버 사이드 API 호출 (Geocoding 등):
 *    - ncpKeyId + Client Secret 필요
 *    - 환경변수: NEXT_PUBLIC_NAVER_MAP_CLIENT_ID, NAVER_MAP_CLIENT_SECRET
 * 
 * 네이버 클라우드 플랫폼에서 발급:
 * https://www.ncloud.com
 * 
 * 참고: 네이버 지도 API v3 업그레이드로 ncpClientId → ncpKeyId로 변경됨
 * https://navermaps.github.io/maps.js.ncp/docs/tutorial-2-Getting-Started.html
 */

declare global {
  interface Window {
    naver: any
    navermap_authFailure?: () => void
  }
}

interface NaverMapProps {
  latitude: number
  longitude: number
  title: string
  apiKey?: string // Client ID (클라이언트 사이드 지도 표시에는 Client ID만 필요)
}

const NAVER_MAP_URL = 'https://map.naver.com/p/search/%EA%B9%80%ED%8F%AC24%EC%8B%9C%ED%9E%90%EB%8F%99%EB%AC%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0/place/37615257?c=15.00,0,0,0,dh&isCorrectAnswer=true&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202512070138&locale=ko&svcName=map_pcv5&searchText=%EA%B9%80%ED%8F%AC24%EC%8B%9C%ED%9E%90%EB%8F%99%EB%AC%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0'

export default function NaverMap({ latitude, longitude, title, apiKey }: NaverMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const scriptLoaded = useRef(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!apiKey || !mapRef.current || scriptLoaded.current) return

    // 인증 실패 핸들러 설정
    window.navermap_authFailure = () => {
      console.error('네이버 지도 API 인증 실패')
      setError('네이버 지도 API 인증에 실패했습니다. 네이버 클라우드 플랫폼에서 도메인 등록 및 API 키 설정을 확인해주세요.')
      scriptLoaded.current = false
    }

    const script = document.createElement('script')
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${apiKey}`
    script.async = true
    
    script.onload = () => {
      if (window.naver && mapRef.current) {
        try {
          const mapOptions = {
            center: new window.naver.maps.LatLng(latitude, longitude),
            zoom: 16,
          }

          const map = new window.naver.maps.Map(mapRef.current, mapOptions)

          const marker = new window.naver.maps.Marker({
            position: new window.naver.maps.LatLng(latitude, longitude),
            map: map,
            title: title,
          })

          const infoWindow = new window.naver.maps.InfoWindow({
            content: `<div style="padding:10px;font-size:14px;font-weight:600;">${title}</div>`,
          })

          window.naver.maps.Event.addListener(marker, 'click', () => {
            if (infoWindow.getMap()) {
              infoWindow.close()
            } else {
              infoWindow.open(map, marker)
            }
          })

          infoWindow.open(map, marker)
          scriptLoaded.current = true
          setError(null)
        } catch (error: any) {
          console.error('네이버 지도 초기화 오류:', error)
          scriptLoaded.current = false
          setError('지도를 불러오는 중 오류가 발생했습니다. 네이버 클라우드 플랫폼에서 도메인 등록을 확인해주세요.')
        }
      }
    }
    
    script.onerror = () => {
      console.error('네이버 지도 API 스크립트 로드 실패')
      scriptLoaded.current = false
      setError('네이버 지도 API를 불러올 수 없습니다. 네이버 클라우드 플랫폼 설정을 확인해주세요.')
    }
    
    document.head.appendChild(script)

    return () => {
      // Cleanup
      if (window.navermap_authFailure) {
        delete window.navermap_authFailure
      }
    }
  }, [apiKey, latitude, longitude, title])

  if (!apiKey) {
    return (
      <div className={styles.mapFallback}>
        <p>지도를 표시하려면 네이버 지도 API 키가 필요합니다.</p>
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
            <li>네이버 클라우드 플랫폼 콘솔 접속</li>
            <li>Application &gt; 해당 애플리케이션 선택</li>
            <li>API 설정에서 "허용된 도메인"에 다음 추가:
              <ul>
                <li><code>http://localhost:3000</code></li>
                <li><code>http://127.0.0.1:3000</code></li>
              </ul>
            </li>
            <li>저장 후 페이지 새로고침</li>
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

