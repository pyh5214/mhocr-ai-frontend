import React from 'react';
import Link from 'next/link';

export default function AnalyticsDashboard() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white min-h-screen">
      <div className="flex h-full flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#dbe0e6] dark:border-gray-800 bg-white dark:bg-background-dark px-10 py-3 sticky top-0 z-50">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <svg
                  className="size-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"></path>
                </svg>
              </div>
              <div className="flex flex-col -gap-1">
                <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight">
                  MH OCR AI
                </h2>
                <p className="text-[10px] text-gray-400 font-medium">무료 플랜</p>
              </div>
            </div>
            <nav className="flex items-center gap-8 ml-4">
              <Link
                href="/file-management"
                className="text-gray-500 dark:text-gray-400 text-sm font-bold hover:text-primary transition-colors"
              >
                파일 관리
              </Link>
              <Link
                href="/analytics"
                className="text-primary dark:text-primary text-sm font-bold relative after:content-[''] after:absolute after:bottom-[-20px] after:left-0 after:w-full after:h-[3px] after:bg-primary"
              >
                통계
              </Link>
              <Link
                href="/settings"
                className="text-gray-500 dark:text-gray-400 text-sm font-bold hover:text-primary transition-colors"
              >
                세팅
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-gray-500 font-bold text-sm">
              <Link className="hover:text-primary" href="/">
                MHOCR
              </Link>
              <Link className="hover:text-primary" href="#">
                MHOntology
              </Link>
            </div>
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700"></div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <p className="text-sm font-bold text-[#111418] dark:text-white leading-tight">
                  Alex Chen
                </p>
                <p className="text-[11px] text-[#617589] leading-tight">무료 플랜</p>
              </div>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-1 ring-gray-200"
                data-alt="User profile avatar"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCRpjioXLXePiEeHYZJx5B8y6Wbb_c0OcME_98n4JOQzQW8cKH7HlbicQbFCEFZt-UFasot4_MA5rlQ4iL6WQV36tbmXHTKUulbrYL9hMOHfY-KZ8DtsVYRt07Yl2fLFo8IzfvoI9SX8zJKhY2FBceoiE3Tx-mhVWDPgZ8syqn-XXqVYql2qDp7hgCI32UzMyPcHaq3a7k_mY3FoGGwzdhxEEPM1uOcixirE65V91PsF1mixNBrromaNVVFwbH2ymcSRY2eQQg2xJ8")',
                }}
              ></div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-10 py-8 flex flex-col max-w-[1440px] mx-auto w-full gap-8">
          {/* Page Header */}
          <div className="flex flex-wrap justify-between items-end gap-3">
            <div className="flex flex-col gap-1">
              <p className="text-[#111418] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">
                통계 대시보드 개요
              </p>
              <p className="text-[#617589] text-base font-normal leading-normal">
                문서 처리 성능 및 시스템 상태에 대한 개요입니다.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-[#dbe0e6] dark:border-gray-800 rounded-lg px-4 h-11 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm">
                <span className="material-symbols-outlined text-gray-500">calendar_month</span>
                <span className="text-[#111418] dark:text-white">최근 30일</span>
                <span className="material-symbols-outlined text-gray-400 text-lg">
                  expand_more
                </span>
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="flex flex-col gap-6 rounded-xl p-6 bg-white dark:bg-gray-900 border border-[#dbe0e6] dark:border-gray-800 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">upload_file</span>
                </div>
                <span className="text-[#078838] bg-[#078838]/10 px-2 py-0.5 rounded text-xs font-bold">
                  +12.5%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#617589] text-xs font-bold uppercase tracking-wider">
                  전체 업로드 파일
                </p>
                <p className="text-[#111418] dark:text-white tracking-light text-3xl font-black leading-tight">
                  1,284
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col gap-6 rounded-xl p-6 bg-white dark:bg-gray-900 border border-[#dbe0e6] dark:border-gray-800 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">task_alt</span>
                </div>
                <span className="text-[#078838] bg-[#078838]/10 px-2 py-0.5 rounded text-xs font-bold">
                  +15.2%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#617589] text-xs font-bold uppercase tracking-wider">
                  OCR 완료
                </p>
                <p className="text-[#111418] dark:text-white tracking-light text-3xl font-black leading-tight">
                  1,240
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col gap-6 rounded-xl p-6 bg-white dark:bg-gray-900 border border-[#dbe0e6] dark:border-gray-800 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">hourglass_empty</span>
                </div>
                <span className="text-[#e73908] bg-[#e73908]/10 px-2 py-0.5 rounded text-xs font-bold">
                  -4.8%
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#617589] text-xs font-bold uppercase tracking-wider">
                  대기 중인 작업
                </p>
                <p className="text-[#111418] dark:text-white tracking-light text-3xl font-black leading-tight">
                  44
                </p>
              </div>
            </div>
          </div>

          {/* Chart and Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart - OCR Success Rate */}
            <div className="lg:col-span-2 flex flex-col gap-6 rounded-xl border border-[#dbe0e6] dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-[#111418] dark:text-white text-xl font-bold">
                    OCR 추출 성공률
                  </h2>
                  <p className="text-[#617589] text-sm">최근 6개월간의 성과 내역</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-primary">98.5%</p>
                  <p className="text-[#078838] text-sm font-medium leading-normal">
                    평균 대비 +0.5%
                  </p>
                </div>
              </div>
              <div className="grid min-h-[300px] grid-flow-col gap-4 items-end justify-items-center px-4 border-b border-[#f0f2f4] dark:border-gray-800 pb-2">
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className="bg-primary/20 hover:bg-primary/40 transition-all rounded-lg w-full max-w-[48px]"
                    style={{ height: '180px' }}
                  ></div>
                  <p className="text-[#617589] text-xs font-bold">1월</p>
                </div>
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className="bg-primary/20 hover:bg-primary/40 transition-all rounded-lg w-full max-w-[48px]"
                    style={{ height: '200px' }}
                  ></div>
                  <p className="text-[#617589] text-xs font-bold">2월</p>
                </div>
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className="bg-primary/20 hover:bg-primary/40 transition-all rounded-lg w-full max-w-[48px]"
                    style={{ height: '160px' }}
                  ></div>
                  <p className="text-[#617589] text-xs font-bold">3월</p>
                </div>
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className="bg-primary/20 hover:bg-primary/40 transition-all rounded-lg w-full max-w-[48px]"
                    style={{ height: '190px' }}
                  ></div>
                  <p className="text-[#617589] text-xs font-bold">4월</p>
                </div>
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className="bg-primary rounded-lg w-full max-w-[48px]"
                    style={{ height: '220px' }}
                  ></div>
                  <p className="text-[#111418] dark:text-white text-xs font-bold">5월</p>
                </div>
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className="bg-primary/20 hover:bg-primary/40 transition-all rounded-lg w-full max-w-[48px]"
                    style={{ height: '140px' }}
                  ></div>
                  <p className="text-[#617589] text-xs font-bold">6월</p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="flex flex-col gap-6 rounded-xl border border-[#dbe0e6] dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-[#111418] dark:text-white text-xl font-bold">최근 활동</h2>
                <Link className="text-primary text-sm font-semibold hover:underline" href="#">
                  전체 보기
                </Link>
              </div>
              <div className="flex flex-col gap-6">
                {/* Activity 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 size-8 rounded-full bg-[#078838]/10 text-[#078838] flex items-center justify-center">
                    <span className="material-symbols-outlined text-base">check_circle</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-[#111418] dark:text-white leading-none">
                      Invoice_March_2024.pdf
                    </p>
                    <p className="text-[11px] text-[#617589] mt-1">12개 필드 추출 성공 • 2분 전</p>
                  </div>
                </div>

                {/* Activity 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-base">sync</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-[#111418] dark:text-white leading-none">
                      Passport_Scan_John.png
                    </p>
                    <p className="text-[11px] text-[#617589] mt-1">OCR 처리 중 • 5분 전</p>
                  </div>
                </div>

                {/* Activity 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 size-8 rounded-full bg-[#078838]/10 text-[#078838] flex items-center justify-center">
                    <span className="material-symbols-outlined text-base">check_circle</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-[#111418] dark:text-white leading-none">
                      Receipt_4922.jpg
                    </p>
                    <p className="text-[11px] text-[#617589] mt-1">5개 필드 추출 성공 • 14분 전</p>
                  </div>
                </div>

                {/* Activity 4 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 size-8 rounded-full bg-[#e73908]/10 text-[#e73908] flex items-center justify-center">
                    <span className="material-symbols-outlined text-base">error</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-[#111418] dark:text-white leading-none">
                      Contract_Draft_v2.docx
                    </p>
                    <p className="text-[11px] text-[#617589] mt-1">
                      추출 실패: 지원하지 않는 파일 형식 • 1시간 전
                    </p>
                  </div>
                </div>

                {/* Activity 5 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 size-8 rounded-full bg-[#078838]/10 text-[#078838] flex items-center justify-center">
                    <span className="material-symbols-outlined text-base">check_circle</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-[#111418] dark:text-white leading-none">
                      Bank_Statement_Q1.pdf
                    </p>
                    <p className="text-[11px] text-[#617589] mt-1">82개 필드 추출 성공 • 2시간 전</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* User Statistics */}
          <div className="flex flex-col gap-6 rounded-xl border border-[#dbe0e6] dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
            <h2 className="text-[#111418] dark:text-white text-xl font-bold">
              사용자별 처리 통계
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* User 1 */}
              <div className="flex flex-col gap-4 p-5 rounded-lg border border-[#f0f2f4] dark:border-gray-800 bg-background-light/30 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div
                    className="size-10 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA2hnrg6U7JbglmX4O_aK_TRcF8CcQoOJAhPPJqMsWTAIiNQsqwMTzNEc776nPQCNXCmhQLSNLYu6EQDMbEM8rNSyMfRkStpEoqOZeAkkdhBRIghUEVJKr90_8uDIfDjocDf5R4GhbPB8Jb0_jYQ2ILu7EHkVIIrvpwj22RhMFaxQi_O1fnK7RJNiStXbW94yjJv6QKKbTWLMgbMhtjFOg-EE9_962jGoPgmhg-vdjCsO_OC86IXspAE94pJuoT5_37uHt0lJB7ne4")',
                    }}
                  ></div>
                  <p className="font-bold text-sm">Alex Johnson</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">업로드 파일</span>
                    <span className="font-bold">452</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">OCR 추출</span>
                    <span className="font-bold text-primary">438</span>
                  </div>
                </div>
              </div>

              {/* User 2 */}
              <div className="flex flex-col gap-4 p-5 rounded-lg border border-[#f0f2f4] dark:border-gray-800 bg-background-light/30 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div
                    className="size-10 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBk_soz-yG8z2oA11Bi3kQU-06nbsLIgCNB1SjPu8_1jFTGLmsr2RUVaXp2fPKwle7CE2jkW3dSzTO9iQrJrZyebyb4HuU0loTLn_lneck0AMI-lyzS5289USNQeMHkcG-LIxMvOSXdPLsytOMnB6tPQsfDgQmJz_YE9FsPFFJEWX1DvcV-jJS1noe1Op8sFlxrArwRQIZsh8GTeEKDfS__OowYjsyhvouTrO3ygKbh72EZLe15UKAU8A_-BBnsASo6fN2gBccOIt8")',
                    }}
                  ></div>
                  <p className="font-bold text-sm">Sarah Miller</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">업로드 파일</span>
                    <span className="font-bold">384</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">OCR 추출</span>
                    <span className="font-bold text-primary">370</span>
                  </div>
                </div>
              </div>

              {/* User 3 */}
              <div className="flex flex-col gap-4 p-5 rounded-lg border border-[#f0f2f4] dark:border-gray-800 bg-background-light/30 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div
                    className="size-10 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBVK9dCJfSoRZdif-17A3NdViPy9AV0vpXoBVqIvkETyq-lkYewb6Em7aDroSrpENxLk7-6W3vaIIikOkW6eyvZ7-H5pCWs5UOmoNRtp1ELUy4jddTFKkif6lcZqVOg833Q870eNnPXNW2ytbwdnWx6A2zBUgc4skU0FGJLH3eeLj_7uivWzU7SXyWmarveEVyFlaz6iDwEYQWT6ODKgjb0_78QGVDvZtzJuLQ50sXNYPx4YOuMeitkGAlsZYGpoxU3Ah_lR7Vor3g")',
                    }}
                  ></div>
                  <p className="font-bold text-sm">David Chen</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">업로드 파일</span>
                    <span className="font-bold">312</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">OCR 추출</span>
                    <span className="font-bold text-primary">305</span>
                  </div>
                </div>
              </div>

              {/* User 4 */}
              <div className="flex flex-col gap-4 p-5 rounded-lg border border-[#f0f2f4] dark:border-gray-800 bg-background-light/30 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <div
                    className="size-10 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB85rdT4yWEJ2zFFyEAVo9pUyDo_hA79kIb95M8ff1CWAnQ099HjzQMQ0Z0Rt9Q_tkIjEmfb5q2A2-yT27q1_PkGBocsNqGD_tgZWBBaoEaQt443TK_wX0oZWw8S-rXCHPQSN8UMQzpLqImy6HMO36CqbCbtt2KAJOlxg9RZhe8xzBgLUdVxGlyGGjnuJCGThe8_uDQV_KrpsQLMEgq1eTCmGCF8GkLtHQLu6o8f6KCa2UvcdUh_oICMr79AtlvFgmzOUEhcqpfmCA")',
                    }}
                  ></div>
                  <p className="font-bold text-sm">Maria Garcia</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">업로드 파일</span>
                    <span className="font-bold">136</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-[#617589]">OCR 추출</span>
                    <span className="font-bold text-primary">127</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
