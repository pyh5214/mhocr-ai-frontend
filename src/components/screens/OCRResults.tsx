import React from 'react';
import Link from 'next/link';

export default function OCRResults() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-gray-100 min-h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center border-b border-solid border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark px-6 py-2 z-50 sticky top-0">
        <div className="flex items-center gap-3 mr-12 shrink-0">
          <div className="size-9 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-2xl">grid_view</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-gray-900 dark:text-white text-lg font-black leading-tight tracking-tight whitespace-nowrap">
              MH OCR AI
            </h2>
            <span className="text-[10px] text-gray-400 font-medium -mt-1">무료 플랜</span>
          </div>
        </div>
        <nav className="flex items-center gap-8">
          <Link
            href="/file-management"
            className="text-primary text-sm font-bold border-b-[3px] border-primary py-4 -mb-2"
          >
            파일 관리
          </Link>
          <Link
            href="/analytics"
            className="text-gray-500 dark:text-gray-400 hover:text-primary text-sm font-bold transition-colors"
          >
            통계
          </Link>
          <Link
            href="/settings"
            className="text-gray-500 dark:text-gray-400 hover:text-primary text-sm font-bold transition-colors"
          >
            세팅
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-8 shrink-0">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-gray-500 dark:text-gray-400 hover:text-primary text-sm font-bold transition-colors"
            >
              MHOCR
            </Link>
            <Link
              href="#"
              className="text-gray-500 dark:text-gray-400 hover:text-primary text-sm font-bold transition-colors"
            >
              MHOntology
            </Link>
          </div>
          <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900 dark:text-white">Alex Chen</p>
              <p className="text-[10px] text-gray-400 font-medium">무료 플랜</p>
            </div>
            <div className="size-9 rounded-full bg-gray-200 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden">
              <img
                alt="User Profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Two Column Layout */}
      <main className="flex flex-1 overflow-hidden h-[calc(100vh-64px)]">
        {/* Left Section - Gallery */}
        <section className="flex-1 bg-white dark:bg-[#151d26] flex flex-col border-r border-gray-200 dark:border-gray-800">
          {/* Toolbar */}
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center bg-white dark:bg-[#151d26] justify-between">
            <span className="text-lg font-bold text-gray-900 dark:text-white whitespace-nowrap">
              추출된 데이터
            </span>
            <div className="flex items-center gap-3">
              <div className="relative w-80">
                <input
                  className="w-full pl-4 pr-10 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-transparent focus:ring-primary focus:border-primary transition-all placeholder:text-gray-400"
                  placeholder="추출 데이터 검색..."
                  type="text"
                />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 text-xl">
                  search
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border view-btn-inactive transition-colors">
                  <span className="material-symbols-outlined text-[22px]">image</span>
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border view-btn-active transition-colors">
                  <span className="material-symbols-outlined text-[22px] font-fill-1">
                    description
                  </span>
                </button>
              </div>
              <button className="px-5 py-2.5 text-sm font-bold bg-primary text-white rounded-lg shadow-sm hover:bg-blue-600 transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">download</span> 이미지
                내보내기
              </button>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="flex-1 overflow-auto p-6">
            <div className="grid grid-cols-3 gap-6">
              {/* Gallery Card 1 - Selected */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden gallery-card-selected shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    1분기_매출_차트.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    2023 회계연도 지역 부서별 분기별 매출 성장을 나타내는 선 그래프입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 01 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 2 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    운영_통계_표.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    비용 절감 지표 및 KPI 목표를 보여주는 상세 운영 효율성 표입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 04 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 3 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    기업_브랜딩_로고.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    요약 보고서 헤더에서 추출된 주요 회사 로고입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 01 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 4 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    클라우드_아키텍처_인포그래픽.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    신경망 레이아웃 분석 파이프라인 및 데이터 흐름을 설명하는 아키텍처 다이어그램입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 02 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 5 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    서버_팜_사진.jpg
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    엔터프라이즈 데이터 센터 시설을 보여주는 12페이지의 스톡 사진입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 12 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 6 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    시장_점유율_그래프.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    2024년 전망에 대한 경쟁사별 시장 점유율을 분석한 파이 차트입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 08 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 7 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    CEO_승인_서명.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    105페이지의 최종 승인 블록에서 추출된 서명입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 105 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 8 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    보안_방패_아이콘.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    OCR 파이프라인에 구현된 데이터 보안 조치를 나타내는 벡터 아이콘입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 44 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>

              {/* Gallery Card 9 */}
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer border-transparent">
                <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-900 overflow-hidden relative group">
                  <img
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5qQwjPJaJA75iBMx7BVhPVW_gMAO4cPESapjaalcc4XK12AtBpi2kAh2RSb_UXh5xBIpcYUHLA2g0WGhCdng3VulJuE-iXK_WznZXbDtfhO3E6A7lw12Hy9kkwLZEqmUAzDOq2Ocl0UHcCeulhOwHVlSds8pkXF_DFNBJ7V9e9ZTqTvo2Y6vH-WMCG5D_MfzAdKWyCXAInu2_xuh45xDRAJb4RW27dxDDME7MMslDG7RRXgRCHAVmGgP456n6J-11e2s7Vcx55Dc"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                    사용자_성장_차트.png
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    PRO-X1 엔진의 월간 활성 사용자 성장을 보여주는 막대 그래프입니다.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
                      출처: 02 페이지
                    </span>
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      check_circle
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Footer */}
          <div className="h-16 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#151d26] px-6 flex items-center justify-between shrink-0">
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
              이전
            </button>
            <div className="flex items-center gap-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                페이지 1 / 112
              </span>
              <div className="flex gap-1">
                <button className="size-8 rounded-lg flex items-center justify-center bg-primary text-white text-xs font-bold">
                  1
                </button>
                <button className="size-8 rounded-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-medium">
                  2
                </button>
                <button className="size-8 rounded-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-medium">
                  3
                </button>
                <span className="px-1 text-gray-400 self-center">...</span>
                <button className="size-8 rounded-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-medium">
                  112
                </button>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors">
              다음
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* Right Sidebar - Metadata Inspector */}
        <aside className="w-[320px] xl:w-[380px] bg-background-light dark:bg-background-dark flex flex-col border-l border-gray-200 dark:border-gray-800">
          <div className="p-6 flex flex-col gap-8 h-full overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-primary text-lg font-bold tracking-tight uppercase">
                  메타데이터
                </h3>
              </div>
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 rounded-lg text-[11px] font-bold text-gray-500 border border-gray-100 dark:border-gray-700 w-full overflow-hidden shadow-sm">
              <span className="material-symbols-outlined text-sm text-primary shrink-0">
                image
              </span>
              <span className="truncate">1분기_매출_차트.png</span>
            </div>

            <div className="grid grid-cols-1 gap-y-6">
              <div>
                <label className="inspector-label">페이지 번호</label>
                <div className="inspector-value">01</div>
              </div>

              <div>
                <label className="inspector-label">AI 태그</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                    REVENUE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-[10px] font-bold">
                    CHART
                  </span>
                  <span className="px-2 py-0.5 rounded bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-[10px] font-bold uppercase">
                    TRENDS
                  </span>
                </div>
              </div>

              <div>
                <label className="inspector-label mb-3">연결된 컨텍스트 텍스트</label>
                <div className="p-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl text-xs text-gray-600 dark:text-gray-400 italic leading-relaxed">
                  "분기별 매출 차트(그림 1.1)에서 알 수 있듯이, 성장 궤도는 이전 회계 주기에서
                  설정된 엔터프라이즈 수준의 벤치마크와 일치합니다..."
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
