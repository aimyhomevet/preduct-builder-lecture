import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function RequestDeletePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-xl w-full bg-surface rounded-2xl shadow-sm border border-border p-8 md:p-12">
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-6 text-center">
              계정 및 데이터 삭제 요청
            </h1>
            
            <div className="space-y-6 text-text-secondary leading-relaxed">
              <p className="text-lg">
                계정 및 데이터 삭제를 원하시는 경우, 가입하신 이메일 주소와 함께 아래 이메일로 삭제 요청 메일을 보내주시기 바랍니다.
              </p>
              
              <div className="bg-background rounded-xl p-6 flex flex-col items-center justify-center gap-2 border border-border/50">
                <span className="text-sm font-medium text-text-light uppercase tracking-wider">이메일 보내기</span>
                <a 
                  href="mailto:support@myhomevet.ai" 
                  className="text-xl md:text-2xl font-bold text-primary hover:text-primary-light transition-colors"
                >
                  support@myhomevet.ai
                </a>
              </div>
              
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-text-light">
                  * 접수된 요청은 <strong>영업일 기준 3일 이내</strong>에 처리되며, 모든 데이터가 안전하게 파기됩니다.
                </p>
                <p className="text-sm text-text-light mt-2">
                  * 데이터 파기 후에는 복구가 불가능하오니 신중하게 요청해 주시기 바랍니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
