import React from 'react';
import AppLayout from '../layout/AppLayout';

export default function LandingPage() {
  return (
    <AppLayout>
        <div className="max-w-6xl mx-auto w-full px-8 pb-16">
          <section className="text-center mt-24 mb-24">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-[56px] md:text-[72px] font-[900] tracking-tight text-[#111418] dark:text-white leading-[1.15]">
                대규모 지능형 <br />
                <span className="text-primary font-black">데이터 추출</span>
              </h1>
              <p className="mt-10 text-[#617589] text-xl font-medium max-w-2xl mx-auto leading-relaxed opacity-90 break-keep">
                비정형 PDF 문서를 최신 AI 기술을 통해 즉시 활용 가능한 정제된 데이터로 변환합니다.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-24">
            <div className="bg-white dark:bg-gray-900 aspect-[1.5/1] rounded-[2rem] border border-[#f0f2f4] dark:border-gray-800 transition-all flex flex-col items-center justify-center p-12 text-center group hover:shadow-xl hover:shadow-gray-100/50 dark:hover:shadow-none">
              <div className="size-14 bg-[#eff6ff] dark:bg-blue-900/30 rounded-full flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-2xl icon-filled">cloud_upload</span>
              </div>
              <h3 className="font-bold text-2xl mb-4 text-[#111418] dark:text-white">1. PDF 업로드</h3>
              <p className="text-base text-[#617589] font-medium max-w-[280px] break-keep">
                오브젝트 스토리지를 활용하여 보안이 강화된 클라우드 저장소에 파일을 안전하게 업로드합니다.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 aspect-[1.5/1] rounded-[2rem] border border-[#f0f2f4] dark:border-gray-800 transition-all flex flex-col items-center justify-center p-12 text-center group hover:shadow-xl hover:shadow-gray-100/50 dark:hover:shadow-none">
              <div className="size-14 bg-[#eff6ff] dark:bg-blue-900/30 rounded-full flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-2xl icon-filled">document_scanner</span>
              </div>
              <h3 className="font-bold text-2xl mb-4 text-[#111418] dark:text-white">2. AI OCR 추출</h3>
              <p className="text-base text-[#617589] font-medium max-w-[340px] break-keep">
                AI 에이전트가 복잡한 문서 내 텍스트, 테이블, 이미지를 정확하게 분류하여 정교하게 추출합니다.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 aspect-[1.5/1] rounded-[2rem] border-2 border-primary/40 dark:border-primary/50 transition-all flex flex-col items-center justify-center p-12 text-center group hover:shadow-xl hover:shadow-blue-100/30 dark:hover:shadow-none">
              <div className="size-14 bg-primary text-white rounded-full flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-2xl icon-filled">psychology</span>
              </div>
              <h3 className="font-bold text-2xl mb-4 text-primary">3. LLM 정제</h3>
              <p className="text-base text-[#617589] font-medium max-w-[340px] break-keep">
                OCR 결과물을 거대언어모델(LLM)로 정규화 및 가공하여 신뢰도 높은 정제 데이터를 생성합니다.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 aspect-[1.5/1] rounded-[2rem] border border-[#f0f2f4] dark:border-gray-800 transition-all flex flex-col items-center justify-center p-12 text-center group hover:shadow-xl hover:shadow-gray-100/50 dark:hover:shadow-none">
              <div className="size-14 bg-[#eff6ff] dark:bg-blue-900/30 rounded-full flex items-center justify-center text-primary mb-8">
                <span className="material-symbols-outlined text-2xl icon-filled">database</span>
              </div>
              <h3 className="font-bold text-2xl mb-4 text-[#111418] dark:text-white">4. 메타데이터 저장</h3>
              <p className="text-base text-[#617589] font-medium max-w-[340px] break-keep">
                페이지 정보 및 키워드 기반 색인을 생성하여 문서 검색 및 데이터 활용도를 극대화합니다.
              </p>
            </div>
          </div>

          <section className="max-w-5xl mx-auto w-full pt-16 border-t border-[#f0f2f4] dark:border-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-4">
              <div className="flex items-center gap-5">
                <span className="material-symbols-outlined text-primary text-3xl font-bold icon-filled">check_circle</span>
                <div>
                  <p className="font-bold text-lg text-[#111418] dark:text-white leading-tight">AI 에이전트 자동화</p>
                  <p className="text-sm text-[#617589] mt-1.5 font-medium break-keep">지능형 자동 데이터 처리 워크플로우</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <span className="material-symbols-outlined text-primary text-3xl font-bold icon-filled">bolt</span>
                <div>
                  <p className="font-bold text-lg text-[#111418] dark:text-white leading-tight">벡터 데이터 전환</p>
                  <p className="text-sm text-[#617589] mt-1.5 font-medium break-keep">RAG 시스템을 위한 고성능 임베딩 지원</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <span className="material-symbols-outlined text-primary text-3xl font-bold icon-filled">hub</span>
                <div>
                  <p className="font-bold text-lg text-[#111418] dark:text-white leading-tight">청킹 최적화</p>
                  <p className="text-sm text-[#617589] mt-1.5 font-medium break-keep">LLM 기반 세밀한 문맥 보존 분할</p>
                </div>
              </div>
            </div>
          </section>
        </div>
    </AppLayout>
  );
}
