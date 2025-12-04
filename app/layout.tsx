import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MyHomeVet - 반려동물 건강 관리',
  description: '세상 모든 반려동물이 건강하게 살 수 있도록 오늘도 가장 앞서 정성스럽게 돌봅니다.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}





