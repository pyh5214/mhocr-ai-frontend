'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface FileItem {
  id: string;
  name: string;
  version: string;
  size: string;
  uploader: {
    name: string;
    avatar: string;
  };
  date: string;
  status: 'pending' | 'processing' | 'completed';
}

const initialFiles: FileItem[] = [
  {
    id: '1',
    name: 'Q4_Invoice_2023.pdf',
    version: 'v2.1',
    size: '4.2 MB',
    uploader: {
      name: 'Sarah Chen',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuGkT4vb4w_oQ9o1gdDk1zhmInhmUwTccgWYcG-qnivZn8x86W4yUqi4yoEyDp7avH46st1y0b7xN4oZk7nLvzgODuRNV3LVxRhJzhrYc7Wu5g5jgdPs7chvb3Wc-_sgP4y-Qy0GfCGI_7SILRFfgIt6GMBANt-Rzge9yDAVVXeClX2cT7uaCjCyXwCecpNkn7oVcm7zsebL_DFLLiAeWQ_jczMHK83PXTHhAlexQAVVg2VSE4U2PdJAX23hkKmUmEJMAdOsfwyk0',
    },
    date: '2023. 10. 12',
    status: 'pending',
  },
  {
    id: '2',
    name: 'contract_draft_final.pdf',
    version: 'v1.0',
    size: '1.8 MB',
    uploader: {
      name: 'Mike Ross',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo_TfMSITZQLuF8mhd30JoGAbHW9DyPOp4Lyx2jRnewxqrItkAR8QqOSnAlchyW7fJIZUZY34hCTbemId5JoF06cnrpn0_Lml6hUQlrI2qnAhwDVi6XmtD_arLrJIV42KPAHm2KrHkFm8opzwp0JfFdDLtx2cEB4Ip1q21_VyyBhzdMcHuwpxI6iwcHoorjc4p_ttEtcB6UfqNzXE4E7Iwv3kkZ3AIclOljNK1S4VFI9z1dPdlS_YeH-ikn_d47vD-eSwA90hfIVQ',
    },
    date: '2023. 10. 11',
    status: 'completed',
  },
  {
    id: '3',
    name: 'product_catalog_2024.pdf',
    version: 'v3.4',
    size: '12.5 MB',
    uploader: {
      name: 'Alex Chen',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrDSRNopgXmXIeQ-G24W7YTVtwG7miLh0KcuGqOd8B4oNlWmPFm4ll6ARchRpOBT4GG2aHTcR3jcwik4-LZcJ4gMGca3JFxNt8eZBtfizAymOwl9j3F24h9JEGJkPcz2GQoavHJ1mzsuwTbAfQFqKabgLNpkPy58SfNa5Xa-l84TqC1Sc9SNOxgkkLYyehRM3RRWRHHnrRYE0_LuobSq1QXiAGtYRTctVivM70W2tsS_bMdkv2rHt4tWshd3fWqma8a_IjJ63WpS0',
    },
    date: '2023. 10. 10',
    status: 'pending',
  },
  {
    id: '4',
    name: 'expense_report_sept.pdf',
    version: 'v1.1',
    size: '0.9 MB',
    uploader: {
      name: 'Sarah Chen',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfobEyIb7fPcVwc9KywU6UWn6j6HjPgcXCWNWT8EuvnDUQkodeF6dr6Eg3FfwbqzfFbB3LPRyQ5ty5lfingWWWSce9q2UIkNPiJS3rJQLvWrSy1QGZurMjlNpoMTZ5fSQOV4Tk1M5zrmuoyeXSNx5L6J0FRMDeN4w9OD885CZqx9V5tf032GgbdNg-QvBTIu9p-uL54FF1MbLLzP25NWfSPXgLoV0_0wuCxmnVGbuCbeqN1EsgiDm9AlYbhn6BP7EcT8dynDvq2f4',
    },
    date: '2023. 10. 09',
    status: 'processing',
  },
  {
    id: '5',
    name: 'annual_report_2023.pdf',
    version: 'v1.2',
    size: '8.4 MB',
    uploader: {
      name: 'Alex Chen',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGq9Y0ujqOi5iVym5q242Y0CJfSjnx3uXypHWpZlNYnYjtaKMdMF4Mg2cFBy5rVKhNRSkvMI0rAP1Zl1ZzT1wjTD5scLxVFAeBMH1W9-wfoTxlRvkqanmt_3gaQji_8aVuxWOCbT6ovQe3QL1i_IjBFmAhA9P61cXbt7j7Yuf_fFl1tDpgITd1I4yD-GmeEFEV6zPd-KhrBn5JfbRsuIxPBrmpBce-RXXUlJEpyY8bMLFC01L2vwGUS8lboFvFThF1iCluFSWaWMM',
    },
    date: '2023. 10. 08',
    status: 'pending',
  },
];

export default function FileManagementList() {
  const router = useRouter();
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllFiles, setShowAllFiles] = useState(true);
  const [showPending, setShowPending] = useState(true);

  const handleUpload = () => {
    router.push('/file-management');
  };

  const handleOCRExtract = (fileId: string) => {
    setFiles(files.map(file =>
      file.id === fileId ? { ...file, status: 'processing' as const } : file
    ));

    setTimeout(() => {
      setFiles(prevFiles => prevFiles.map(file =>
        file.id === fileId ? { ...file, status: 'completed' as const } : file
      ));

      setTimeout(() => {
        router.push('/ocr/results');
      }, 500);
    }, 2000);
  };

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = (showPending && file.status === 'pending') ||
                         (!showPending && file.status === 'completed');
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#f9fafb]">
      {/* Header with underline navigation style */}
      <header className="h-16 border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-10 h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-xl">grid_view</span>
              </div>
              <span className="font-bold text-lg tracking-tight whitespace-nowrap">MH OCR AI</span>
            </Link>

            {/* Main Navigation with underline style */}
            <nav className="hidden md:flex items-center gap-8 h-full">
              <Link
                href="/file-management"
                className="flex items-center px-1 py-4 text-sm font-bold transition-colors border-b-2 h-full whitespace-nowrap border-primary text-primary"
              >
                파일 관리
              </Link>
              <Link
                href="/analytics"
                className="flex items-center px-1 py-4 text-sm font-bold transition-colors border-b-2 h-full whitespace-nowrap border-transparent text-slate-500 hover:text-slate-700"
              >
                통계
              </Link>
              <Link
                href="/settings"
                className="flex items-center px-1 py-4 text-sm font-bold transition-colors border-b-2 h-full whitespace-nowrap border-transparent text-slate-500 hover:text-slate-700"
              >
                세팅
              </Link>
            </nav>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-8 h-full">
            {/* Sub Navigation */}
            <div className="hidden lg:flex items-center gap-6 h-full">
              <Link
                href="/"
                className="text-sm font-bold text-slate-600 hover:text-primary transition-colors"
              >
                MHOCR
              </Link>
              <Link
                href="#"
                className="text-sm font-bold text-slate-600 hover:text-primary transition-colors"
              >
                MHOntology
              </Link>
            </div>

            <div className="h-6 w-px bg-slate-200 hidden lg:block"></div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Alex Chen</p>
                <p className="text-[10px] text-slate-400 font-medium">무료 플랜</p>
              </div>
              <img
                alt="Alex Chen"
                className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGq9Y0ujqOi5iVym5q242Y0CJfSjnx3uXypHWpZlNYnYjtaKMdMF4Mg2cFBy5rVKhNRSkvMI0rAP1Zl1ZzT1wjTD5scLxVFAeBMH1W9-wfoTxlRvkqanmt_3gaQji_8aVuxWOCbT6ovQe3QL1i_IjBFmAhA9P61cXbt7j7Yuf_fFl1tDpgITd1I4yD-GmeEFEV6zPd-KhrBn5JfbRsuIxPBrmpBce-RXXUlJEpyY8bMLFC01L2vwGUS8lboFvFThF1iCluFSWaWMM"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">파일 관리</h1>
              <p className="text-sm text-slate-500">
                문서 관리에서 OCR 텍스트 추출부터 메타정보 편집까지 한 번에 처리합니다.
              </p>
            </div>
            <div>
              <button
                onClick={handleUpload}
                className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">upload</span>
                새 업로드
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            {/* Search and Filters */}
            <div className="p-5 flex flex-col lg:flex-row items-center justify-between gap-6 border-b border-slate-50">
              <div className="relative w-full lg:w-96">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
                  search
                </span>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-slate-900 placeholder-slate-400 transition-all font-medium"
                  placeholder="파일명으로 검색..."
                  type="text"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <button
                  onClick={() => setShowAllFiles(!showAllFiles)}
                  className={showAllFiles ? "filter-chip filter-chip-active" : "filter-chip filter-chip-inactive"}
                >
                  {showAllFiles ? (
                    <span className="material-symbols-outlined text-sm">check</span>
                  ) : (
                    <div className="w-3.5 h-3.5 border border-slate-300 rounded-sm bg-white"></div>
                  )}
                  전체파일
                </button>
                <button className="filter-chip filter-chip-inactive">
                  <div className="w-3.5 h-3.5 border border-slate-300 rounded-sm bg-white"></div>
                  내파일
                </button>
                <button
                  onClick={() => setShowPending(!showPending)}
                  className={showPending ? "filter-chip filter-chip-active" : "filter-chip filter-chip-inactive"}
                >
                  {showPending ? (
                    <span className="material-symbols-outlined text-sm">check</span>
                  ) : (
                    <div className="w-3.5 h-3.5 border border-slate-300 rounded-sm bg-white"></div>
                  )}
                  대기중
                </button>
                <button
                  onClick={() => setShowPending(!showPending)}
                  className={!showPending ? "filter-chip filter-chip-active" : "filter-chip filter-chip-inactive"}
                >
                  {!showPending ? (
                    <span className="material-symbols-outlined text-sm">check</span>
                  ) : (
                    <div className="w-3.5 h-3.5 border border-slate-300 rounded-sm bg-white"></div>
                  )}
                  완료됨
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      파일명
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      버전
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      크기
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      업로더
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      업로드 날짜
                    </th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400 text-right">
                      작업
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-red-500 text-lg">
                            picture_as_pdf
                          </span>
                        </div>
                        <span className="text-sm font-bold text-slate-700">
                          {file.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        {file.version}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                      {file.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          alt={file.uploader.name}
                          className="w-6 h-6 rounded-full object-cover"
                          src={file.uploader.avatar}
                        />
                        <span className="text-sm text-slate-600 font-bold">{file.uploader.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                      {file.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        {file.status === 'pending' && (
                          <button
                            onClick={() => handleOCRExtract(file.id)}
                            className="bg-primary hover:bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider transition-all shadow-sm"
                          >
                            OCR 추출
                          </button>
                        )}
                        {file.status === 'processing' && (
                          <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider border border-amber-100">
                            <span className="material-symbols-outlined text-xs animate-spin">sync</span>
                            처리 중
                          </span>
                        )}
                        {file.status === 'completed' && (
                          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider border border-emerald-100">
                            <span className="material-symbols-outlined text-xs">check_circle</span>
                            완료됨
                          </span>
                        )}
                        <button className="text-slate-400 hover:text-slate-600">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-400 font-bold">전체 1,248개 중 1-10 표시 중</p>
              <div className="flex items-center gap-1">
                <button
                  className="p-1.5 rounded text-slate-400 hover:bg-slate-50 disabled:opacity-30"
                  disabled
                >
                  <span className="material-symbols-outlined text-xl">chevron_left</span>
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded bg-primary text-white text-xs font-bold shadow-sm">
                  1
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-slate-50 text-xs font-bold text-slate-600">
                  2
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-slate-50 text-xs font-bold text-slate-600">
                  3
                </button>
                <span className="px-1 text-slate-300 text-xs font-bold">...</span>
                <button className="w-7 h-7 flex items-center justify-center rounded hover:bg-slate-50 text-xs font-bold text-slate-600">
                  125
                </button>
                <button className="p-1.5 rounded text-slate-400 hover:bg-slate-50">
                  <span className="material-symbols-outlined text-xl">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
