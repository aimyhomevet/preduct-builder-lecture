import styles from './MapImage.module.css'

const NAVER_MAP_URL = 'https://map.naver.com/p/search/%EA%B9%80%ED%8F%AC24%EC%8B%9C%ED%9E%90%EB%8F%99%EB%AC%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0/place/37615257?c=15.00,0,0,0,dh&isCorrectAnswer=true&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202512070138&locale=ko&svcName=map_pcv5&searchText=%EA%B9%80%ED%8F%AC24%EC%8B%9C%ED%9E%90%EB%8F%99%EB%AC%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0'

interface MapImageProps {
  imageUrl?: string
  title: string
}

export default function MapImage({ imageUrl, title }: MapImageProps) {
  // 이미지가 제공되지 않으면 기본 경로 사용
  const imagePath = imageUrl || '/map-image.jpg'

  return (
    <div className={styles.mapContainer}>
      <div className={styles.mapImageWrapper}>
        <img 
          src={imagePath} 
          alt={`${title} 위치 지도`}
          className={styles.mapImage}
        />
      </div>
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

