# MyHomeVet 홈페이지

반려동물 건강 관리 플랫폼 MyHomeVet의 공식 홈페이지입니다.

## 기술 스택

- Next.js 14 (App Router)
- TypeScript
- CSS Modules

## 시작하기

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm start
```

## 컬러 팔레트

- 메인 컬러: `#FF6E2E`
- 서브 컬러: `#FFE32E`
- 화이트: `#FFFFFF`

## 프로젝트 구조

```
myhomevet_homepage/
├── app/
│   ├── layout.tsx      # 루트 레이아웃
│   ├── page.tsx        # 메인 페이지
│   └── globals.css     # 전역 스타일
├── components/
│   ├── HeroSection.tsx      # 히어로 섹션
│   ├── ServiceSection.tsx   # 서비스 섹션
│   ├── ServiceCard.tsx      # 서비스 카드
│   ├── CTASection.tsx       # CTA 섹션
│   └── Footer.tsx           # 푸터
└── package.json
```







