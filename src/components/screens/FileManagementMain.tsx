'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import AppLayout from '../layout/AppLayout';
import Image from 'next/image';

export default function FileManagementMain() {
  const router = useRouter();

  const handleConfirmUpload = () => {
    router.push('/file-management/list');
  };

  return (
    <AppLayout>
      <div className="flex-1 p-6 md:p-10 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">파일 업로드</h1>
              <p className="text-sm text-slate-500">OCR 텍스트 추출을 위해 PDF 파일을 업로드하세요.</p>
            </div>
            <div>
              <button className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm">
                <span className="material-symbols-outlined text-lg">refresh</span>
                신규 업로드
              </button>
            </div>
          </div>

          {/* Upload Area */}
          <div className="mb-8 bg-blue-50/30 rounded-xl border-2 border-dashed border-primary/40 p-12 text-center relative">
            <button className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-slate-100">
                <span className="material-symbols-outlined text-4xl text-red-500">picture_as_pdf</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-1">2024_사업계획서.pdf</h2>
              <p className="text-sm text-slate-400 mb-8 font-medium">5.4 MB</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleConfirmUpload}
                  className="w-full sm:w-48 bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-lg text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  확인
                </button>
              </div>
            </div>
          </div>

          {/* File Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Search and Filters */}
            <div className="p-5 flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-96">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
                  search
                </span>
                <input
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="파일명으로 검색..."
                  type="text"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button className="filter-chip filter-chip-active">
                  <span className="material-symbols-outlined text-[18px]">check_box</span>
                  전체파일
                </button>
                <button className="filter-chip filter-chip-inactive">
                  <span className="material-symbols-outlined text-[18px]">check_box_outline_blank</span>
                  내파일
                </button>
                <button className="filter-chip filter-chip-active">
                  <span className="material-symbols-outlined text-[18px]">check_box</span>
                  대기중
                </button>
                <button className="filter-chip filter-chip-inactive">
                  <span className="material-symbols-outlined text-[18px]">check_box_outline_blank</span>
                  완료됨
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-y border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      파일명
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      버전
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      용량
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      업로더
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      업로드 날짜
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-right">
                      작업
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {/* Row 1 - Editing */}
                  <tr className="bg-blue-50/20 transition-colors border-l-4 border-primary">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-red-500 text-lg">picture_as_pdf</span>
                        </div>
                        <input
                          className="text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded px-2 py-1 w-48 focus:border-primary focus:ring-1 focus:ring-primary/20"
                          type="text"
                          defaultValue="Q4_Invoice_2023.pdf"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 rounded px-2 py-1 w-16 uppercase focus:border-primary focus:ring-1 focus:ring-primary/20"
                        type="text"
                        defaultValue="v2.1"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">4.2 MB</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          alt="Sarah Chen"
                          className="w-6 h-6 rounded-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuGkT4vb4w_oQ9o1gdDk1zhmInhmUwTccgWYcG-qnivZn8x86W4yUqi4yoEyDp7avH46st1y0b7xN4oZk7nLvzgODuRNV3LVxRhJzhrYc7Wu5g5jgdPs7chvb3Wc-_sgP4y-Qy0GfCGI_7SILRFfgIt6GMBANt-Rzge9yDAVVXeClX2cT7uaCjCyXwCecpNkn7oVcm7zsebL_DFLLiAeWQ_jczMHK83PXTHhAlexQAVVg2VSE4U2PdJAX23hkKmUmEJMAdOsfwyk0"
                        />
                        <span className="text-sm text-slate-600 font-medium">Sarah Chen</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">2023. 10. 12</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button className="bg-primary hover:bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider transition-all shadow-sm">
                          변경사항 저장
                        </button>
                        <button className="text-primary p-1 bg-primary/10 rounded border border-primary/20">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 2 - Completed */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-red-500 text-lg">picture_as_pdf</span>
                        </div>
                        <span className="text-sm font-bold text-slate-700">contract_draft_final.pdf</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        v1.0
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">1.8 MB</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          alt="Mike Ross"
                          className="w-6 h-6 rounded-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo_TfMSITZQLuF8mhd30JoGAbHW9DyPOp4Lyx2jRnewxqrItkAR8QqOSnAlchyW7fJIZUZY34hCTbemId5JoF06cnrpn0_Lml6hUQlrI2qnAhwDVi6XmtD_arLrJIV42KPAHm2KrHkFm8opzwp0JfFdDLtx2cEB4Ip1q21_VyyBhzdMcHuwpxI6iwcHoorjc4p_ttEtcB6UfqNzXE4E7Iwv3kkZ3AIclOljNK1S4VFI9z1dPdlS_YeH-ikn_d47vD-eSwA90hfIVQ"
                        />
                        <span className="text-sm text-slate-600 font-medium">Mike Ross</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">2023. 10. 11</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider border border-emerald-100">
                          <span className="material-symbols-outlined text-xs">check_circle</span>
                          완료
                        </span>
                        <button className="text-slate-400 hover:text-slate-600">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 3 - Ready for OCR */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-red-500 text-lg">picture_as_pdf</span>
                        </div>
                        <span className="text-sm font-bold text-slate-700">product_catalog_2024.pdf</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        v3.4
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">12.5 MB</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          alt="Alex Chen"
                          className="w-6 h-6 rounded-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrDSRNopgXmXIeQ-G24W7YTVtwG7miLh0KcuGqOd8B4oNlWmPFm4ll6ARchRpOBT4GG2aHTcR3jcwik4-LZcJ4gMGca3JFxNt8eZBtfizAymOwl9j3F24h9JEGJkPcz2GQoavHJ1mzsuwTbAfQFqKabgLNpkPy58SfNa5Xa-l84TqC1Sc9SNOxgkkLYyehRM3RRWRHHnrRYE0_LuobSq1QXiAGtYRTctVivM70W2tsS_bMdkv2rHt4tWshd3fWqma8a_IjJ63WpS0"
                        />
                        <span className="text-sm text-slate-600 font-medium">Alex Chen</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">2023. 10. 10</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button className="bg-primary hover:bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider transition-all shadow-sm">
                          OCR 추출
                        </button>
                        <button className="text-slate-400 hover:text-slate-600">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 4 - Processing */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-red-500 text-lg">picture_as_pdf</span>
                        </div>
                        <span className="text-sm font-bold text-slate-700">expense_report_sept.pdf</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        v1.1
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">0.9 MB</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          alt="Sarah Chen"
                          className="w-6 h-6 rounded-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfobEyIb7fPcVwc9KywU6UWn6j6HjPgcXCWNWT8EuvnDUQkodeF6dr6Eg3FfwbqzfFbB3LPRyQ5ty5lfingWWWSce9q2UIkNPiJS3rJQLvWrSy1QGZurMjlNpoMTZ5fSQOV4Tk1M5zrmuoyeXSNx5L6J0FRMDeN4w9OD885CZqx9V5tf032GgbdNg-QvBTIu9p-uL54FF1MbLLzP25NWfSPXgLoV0_0wuCxmnVGbuCbeqN1EsgiDm9AlYbhn6BP7EcT8dynDvq2f4"
                        />
                        <span className="text-sm text-slate-600 font-medium">Sarah Chen</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">2023. 10. 09</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider border border-amber-100">
                          <span className="material-symbols-outlined text-xs animate-spin">sync</span>
                          처리 중
                        </span>
                        <button className="text-slate-400 hover:text-slate-600">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Row 5 */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-red-500 text-lg">picture_as_pdf</span>
                        </div>
                        <span className="text-sm font-bold text-slate-700">annual_report_2023.pdf</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
                        v1.2
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">8.4 MB</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <img
                          alt="Alex Chen"
                          className="w-6 h-6 rounded-full object-cover"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGq9Y0ujqOi5iVym5q242Y0CJfSjnx3uXypHWpZlNYnYjtaKMdMF4Mg2cFBy5rVKhNRSkvMI0rAP1Zl1ZzT1wjTD5scLxVFAeBMH1W9-wfoTxlRvkqanmt_3gaQji_8aVuxWOCbT6ovQe3QL1i_IjBFmAhA9P61cXbt7j7Yuf_fFl1tDpgITd1I4yD-GmeEFEV6zPd-KhrBn5JfbRsuIxPBrmpBce-RXXUlJEpyY8bMLFC01L2vwGUS8lboFvFThF1iCluFSWaWMM"
                        />
                        <span className="text-sm text-slate-600 font-medium">Alex Chen</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">2023. 10. 08</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button className="bg-primary hover:bg-blue-600 text-white text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider transition-all shadow-sm">
                          OCR 추출
                        </button>
                        <button className="text-slate-400 hover:text-slate-600">
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-400 font-bold">1,248개 중 1-5 표시 중</p>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded text-slate-400 hover:bg-slate-50 disabled:opacity-30" disabled>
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
                <span className="px-1 text-slate-300 text-xs">...</span>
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
      </div>
    </AppLayout>
  );
}
