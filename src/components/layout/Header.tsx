import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full bg-white dark:bg-background-dark border-b border-[#f0f2f4] dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Left Section: Logo + Navigation */}
          <div className="flex items-center gap-12">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-primary size-9 rounded-lg flex items-center justify-center text-white shadow-sm">
                <span className="material-symbols-outlined text-2xl icon-filled">grid_view</span>
              </div>
              <span className="text-xl font-black tracking-tight">MH OCR AI</span>
            </Link>

            {/* Main Navigation */}
            <nav className="hidden lg:flex items-center gap-4">
              <Link href="/file-management" className="nav-link">
                파일 관리
              </Link>
              <Link href="/analytics" className="nav-link">
                통계
              </Link>
              <Link href="/settings" className="nav-link">
                세팅
              </Link>
            </nav>
          </div>

          {/* Right Section: Sub-nav + User Profile */}
          <div className="flex items-center gap-8">
            {/* Sub Navigation */}
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/" className="nav-link">
                MH OCR AI
              </Link>
              <Link href="#" className="nav-link">
                MH Ontology AI
              </Link>
            </nav>

            {/* User Profile */}
            <div className="flex items-center gap-4 pl-8 border-l border-gray-100 dark:border-gray-800">
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-sm font-bold leading-none text-[#111418] dark:text-white">
                  Alex Chen
                </p>
                <p className="text-[11px] font-medium text-[#617589] mt-1">무료 플랜</p>
              </div>
              <div
                className="size-10 rounded-full bg-center bg-cover border border-gray-200 ring-2 ring-gray-50 dark:ring-gray-800"
                data-alt="User profile avatar"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB5RdXmXq7GCmaJ57-R1GsPe7X98_OQYcQd3c_qwamQ6MO1852yvfghUlNsLC3X_ldCbtWkv70duuJzEuKEHh_TUO0J0FxaYr1ge2_zfyRuINSuMQlCJnJo8yi9FHNjivVQWweW8_L_DEHWnwDoQtVZ597aBykMKH3gm75_uIapQ5r0Dk-HTthQrEVEf64s-uOtRZvMBZUcAYgkHfapkcSJU5QSyd0j9e4DLNfZHofdSbcDv-hbW1PDXt5W2GdrKOcau0gmLqtzlac')",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
