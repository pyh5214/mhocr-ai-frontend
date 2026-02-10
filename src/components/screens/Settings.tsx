'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Settings() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-[#111418] dark:text-white overflow-hidden">
      {/* Modal - Template Add Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
        <div className="bg-white dark:bg-[#1a202c] w-full max-w-[480px] rounded-xl shadow-2xl overflow-hidden border border-[#dbe0e6] dark:border-[#2d3748]">
          <div className="p-6 border-b border-[#dbe0e6] dark:border-[#2d3748]">
            <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight">
              템플릿 추가
            </h2>
            <p className="text-[#617589] dark:text-gray-400 text-sm mt-1">
              새로운 문서 파싱을 위한 정보를 입력해 주세요.
            </p>
          </div>
          <div className="p-6 space-y-5">
            <label className="flex flex-col gap-2">
              <p className="text-[#111418] dark:text-white text-sm font-bold">템플릿 명</p>
              <input
                className="form-input flex w-full rounded-lg text-[#111418] dark:text-white border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] h-12 px-4 text-base focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="예: 표준 영수증"
                type="text"
              />
            </label>
            <label className="flex flex-col gap-2">
              <p className="text-[#111418] dark:text-white text-sm font-bold">코드 번호</p>
              <input
                className="form-input flex w-full rounded-lg text-[#111418] dark:text-white border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] h-12 px-4 text-base focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="예: TMP-001"
                type="text"
              />
            </label>
          </div>
          <div className="p-6 bg-gray-50 dark:bg-[#2d3748]/30 flex justify-end gap-3">
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-2.5 rounded-lg font-bold text-[#617589] hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              취소
            </button>
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-2.5 rounded-lg font-bold bg-primary hover:bg-primary/90 text-white transition-colors"
            >
              추가
            </button>
          </div>
        </div>
        </div>
      )}

      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#1a202c] px-10 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">grid_view</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-tight">
              MH OCR AI
            </h1>
            <p className="text-[10px] text-[#617589] font-medium -mt-1">무료 플랜</p>
          </div>
          <nav className="flex items-center gap-8 ml-12">
            <Link
              className="text-[#617589] hover:text-primary text-sm font-bold transition-colors"
              href="/file-management"
            >
              파일 관리
            </Link>
            <Link
              className="text-[#617589] hover:text-primary text-sm font-bold transition-colors"
              href="/analytics"
            >
              통계
            </Link>
            <Link
              className="text-primary text-sm font-bold border-b-2 border-primary pb-1"
              href="/settings"
            >
              세팅
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-6 text-sm font-bold text-[#617589]">
            <Link className="hover:text-primary transition-colors uppercase" href="/">
              MHOCR
            </Link>
            <Link className="hover:text-primary transition-colors" href="#">
              MHOntology
            </Link>
          </div>
          <div className="h-6 w-[1px] bg-[#dbe0e6] dark:bg-[#2d3748]"></div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <p className="text-sm font-bold text-[#111418] dark:text-white leading-tight">
                John Doe
              </p>
              <p className="text-[10px] font-medium text-[#617589] dark:text-gray-400 leading-tight">
                무료 플랜
              </p>
            </div>
            <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-900/30 overflow-hidden border border-[#dbe0e6] dark:border-[#2d3748] flex items-center justify-center">
              <img
                alt="User profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3kk_gqN1shrxKz6PdCZHXfRw2vWfQTjAHxUaQvnYiRiNqbj8ppat5tLtqB6RvV9BG5S7P5V9IXhxNakO4xNdgTJtlstDE6sTjS0IK_9dS8Aph2SLVbREYrz2XdfBjpX7HHLBwVNX9nvGEDX8iVhG_rB7HPEJZRBBXrPZ1NXsOPDGi6KjugDqWmTxFokNWp6-ewLruDzaxILpKMQdLq6w5HNEeT3yEXodB38dt62xhft9IagwkAJnXeaHTWmvYY5asR4MPaQSS1hM"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col max-w-[1100px] mx-auto py-10 px-6">
        {/* Page Header */}
        <div className="flex flex-wrap justify-between gap-3 mb-8">
          <div className="flex min-w-72 flex-col gap-1">
            <p className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-tight">
              설정 및 템플릿
            </p>
            <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
              계정, 추출 템플릿 및 시스템 데이터를 관리합니다.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 border-b border-[#dbe0e6] dark:border-[#2d3748] sticky top-[65px] bg-background-light dark:bg-background-dark z-40">
          <div className="flex gap-8 overflow-x-auto no-scrollbar">
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-[#617589] hover:text-primary pb-[13px] pt-4 whitespace-nowrap transition-colors"
              href="#profile"
            >
              <p className="text-sm font-bold leading-normal tracking-wide">사용자 프로필</p>
            </a>
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-primary text-primary pb-[13px] pt-4 whitespace-nowrap"
              href="#templates"
            >
              <p className="text-sm font-bold leading-normal tracking-wide">템플릿 관리</p>
            </a>
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-[#617589] hover:text-primary pb-[13px] pt-4 whitespace-nowrap transition-colors"
              href="#data-management"
            >
              <p className="text-sm font-bold leading-normal tracking-wide">데이터 관리</p>
            </a>
            <a
              className="flex flex-col items-center justify-center border-b-[3px] border-transparent text-[#617589] hover:text-primary pb-[13px] pt-4 whitespace-nowrap transition-colors"
              href="#version"
            >
              <p className="text-sm font-bold leading-normal tracking-wide">버전 정보</p>
            </a>
          </div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 gap-12">
          {/* User Profile Section */}
          <section
            className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#dbe0e6] dark:border-[#2d3748] overflow-hidden scroll-mt-32"
            id="profile"
          >
            <div className="p-6 border-b border-[#dbe0e6] dark:border-[#2d3748]">
              <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight">
                사용자 프로필
              </h2>
              <p className="text-[#617589] dark:text-gray-400 text-sm">
                개인 정보 및 로그인 자격 증명을 업데이트합니다.
              </p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <p className="text-[#111418] dark:text-white text-sm font-medium">사용자명</p>
                  <input
                    className="form-input flex w-full rounded-lg text-[#111418] dark:text-white border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] h-12 px-4 text-base focus:border-primary focus:ring-1 focus:ring-primary"
                    type="text"
                    defaultValue="john_doe_ocr"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <p className="text-[#111418] dark:text-white text-sm font-medium">
                    이메일 주소
                  </p>
                  <input
                    className="form-input flex w-full rounded-lg text-[#111418] dark:text-white border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] h-12 px-4 text-base focus:border-primary focus:ring-1 focus:ring-primary"
                    type="email"
                    defaultValue="john.doe@enterprise.com"
                  />
                </label>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-[#2d3748]/30 p-6 flex justify-end">
              <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-bold transition-colors">
                변경 사항 저장
              </button>
            </div>
          </section>

          {/* Template Management Section */}
          <section
            className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#dbe0e6] dark:border-[#2d3748] overflow-hidden scroll-mt-32"
            id="templates"
          >
            <div className="p-6 border-b border-[#dbe0e6] dark:border-[#2d3748] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">description</span>
                  템플릿 관리
                </h2>
                <p className="text-[#617589] dark:text-gray-400 text-sm">
                  문서 파싱 템플릿을 생성하고 구성합니다.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">add</span>
                새 템플릿 추가
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Template Card 1 */}
                <div className="border border-[#dbe0e6] dark:border-[#2d3748] rounded-xl p-5 hover:shadow-md transition-shadow bg-background-light/30 dark:bg-background-dark/20 group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                      <span className="material-symbols-outlined">receipt_long</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className="p-2 text-[#617589] hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                        title="템플릿 수정"
                      >
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button
                        className="p-2 text-[#617589] hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        title="템플릿 삭제"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </div>
                  <h3 className="text-[#111418] dark:text-white font-bold text-lg mb-1">
                    표준 송장
                  </h3>
                  <p className="text-[#617589] dark:text-gray-400 text-xs">
                    최종 수정일: 2023년 10월 24일
                  </p>
                </div>

                {/* Template Card 2 */}
                <div className="border border-[#dbe0e6] dark:border-[#2d3748] rounded-xl p-5 hover:shadow-md transition-shadow bg-background-light/30 dark:bg-background-dark/20 group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                      <span className="material-symbols-outlined">description</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        className="p-2 text-[#617589] hover:text-primary hover:bg-primary/5 rounded-full transition-colors"
                        title="템플릿 수정"
                      >
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button
                        className="p-2 text-[#617589] hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        title="템플릿 삭제"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </div>
                  <h3 className="text-[#111418] dark:text-white font-bold text-lg mb-1">
                    구매 주문서
                  </h3>
                  <p className="text-[#617589] dark:text-gray-400 text-xs">
                    최종 수정일: 2023년 10월 12일
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Data Management Section */}
          <section
            className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#dbe0e6] dark:border-[#2d3748] overflow-hidden scroll-mt-32"
            id="data-management"
          >
            <div className="p-6 border-b border-[#dbe0e6] dark:border-[#2d3748]">
              <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">database</span>
                데이터 관리
              </h2>
              <p className="text-[#617589] dark:text-gray-400 text-sm">
                소스 파일, 추출된 메타데이터 및 애플리케이션 로그를 관리합니다.
              </p>
            </div>
            <div className="p-6">
              <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-4 rounded-lg flex gap-4 items-start mb-6">
                <span className="material-symbols-outlined text-red-500">report</span>
                <div>
                  <p className="text-red-700 dark:text-red-400 font-bold text-sm">심각한 경고</p>
                  <p className="text-red-600 dark:text-red-300 text-sm mb-1">
                    데이터 초기화를 수행하면 업로드된 모든 소스 PDF 파일과 추출된 모든
                    메타데이터/로그가 영구적으로 삭제됩니다. 이 작업은 취소할 수 없습니다.
                  </p>
                  <p className="text-red-700 dark:text-red-400 text-xs font-semibold">
                    해당 내용은 관리자 권한을 가진 사용자만 실행할 수 있습니다.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center justify-between p-4 bg-background-light dark:bg-background-dark/50 rounded-lg">
                  <div className="flex flex-col">
                    <p className="text-[#111418] dark:text-white font-semibold">
                      소스 PDF 파일 (Minio)
                    </p>
                    <p className="text-[#617589] dark:text-gray-400 text-sm">
                      1,248개 파일 (4.2 GB)
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-background-light dark:bg-background-dark/50 rounded-lg">
                  <div>
                    <p className="text-[#111418] dark:text-white font-semibold">
                      추출된 메타데이터 (MongoDB)
                    </p>
                    <p className="text-[#617589] dark:text-gray-400 text-sm">
                      15.2k 레코드 / 85.4k 로그 이벤트
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <button
                  className="w-full bg-[#ef4444] hover:bg-[#dc2626] text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 opacity-80 cursor-not-allowed"
                  disabled
                >
                  <span className="material-symbols-outlined">delete_sweep</span>
                  모든 사용자 업로드 및 추출된 데이터 삭제 (관리자 전용)
                </button>
              </div>
            </div>
          </section>

          {/* Version Information Section */}
          <section
            className="bg-white dark:bg-[#1a202c] rounded-xl shadow-sm border border-[#dbe0e6] dark:border-[#2d3748] overflow-hidden mb-20 scroll-mt-32"
            id="version"
          >
            <div className="p-6 border-b border-[#dbe0e6] dark:border-[#2d3748]">
              <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                버전 정보
              </h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-[#617589] dark:text-gray-400 text-xs uppercase tracking-wider font-bold">
                    앱 버전
                  </p>
                  <p className="text-[#111418] dark:text-white text-2xl font-black">
                    v2.4.0-stable
                  </p>
                </div>
                <div>
                  <p className="text-[#617589] dark:text-gray-400 text-xs uppercase tracking-wider font-bold">
                    빌드 날짜
                  </p>
                  <p className="text-[#111418] dark:text-white font-medium">2023년 10월 27일</p>
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="text-[#617589] dark:text-gray-400 text-xs uppercase tracking-wider font-bold mb-3">
                  변경 이력
                </p>
                <div className="space-y-4 max-h-[200px] overflow-y-auto pr-4 scrollbar-thin">
                  <div className="border-l-2 border-primary pl-4 py-1">
                    <p className="text-sm font-bold text-[#111418] dark:text-white">v2.4.0</p>
                    <ul className="list-disc list-inside text-xs text-[#617589] dark:text-gray-400 space-y-1 mt-1">
                      <li>필기체 인식 정확도 15% 개선</li>
                      <li>다중 열 PDF 레이아웃 지원 추가</li>
                      <li>템플릿 관리 시스템 도입</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#1a202c] border-t border-[#dbe0e6] dark:border-[#2d3748] py-8 text-center">
        <p className="text-sm text-[#617589] dark:text-gray-400">
          © 2023 MHOCR AI Enterprise. 모든 권리 보유.
        </p>
      </footer>
    </div>
  );
}
