import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { Language } from '../types';
import { soundManager } from '../utils/audio';

export interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
  language: Language;
  itemName?: { fr: string; tn: string };
  className?: string;
  idPrefix?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [6, 9, 12],
  language,
  itemName = { fr: 'idées', tn: 'دبارات' },
  className = '',
  idPrefix = 'pagination',
}) => {
  const isTn = language === 'tn';
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // If no items, do not render pagination controls
  if (totalItems === 0) {
    return null;
  }

  const startItem = Math.min((currentPage - 1) * pageSize + 1, totalItems);
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const handlePageClick = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    soundManager.playPop(480);
    onPageChange(page);
  };

  // Build pagination numbers array with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) {
        pages.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div
      id={`${idPrefix}-container`}
      className={`p-2.5 sm:p-3.5 rounded-2xl bg-[#181310] border border-stone-800 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-300 ${className}`}
    >
      {/* 1. Item Counter & Summary */}
      <div className="flex items-center gap-2 text-stone-400 font-medium">
        <span className="inline-flex items-center gap-1">
          <span className="font-extrabold text-white font-mono">
            {startItem}–{endItem}
          </span>
          <span className="text-stone-500">{isTn ? 'من أصل' : 'sur'}</span>
          <span className="font-extrabold text-amber-400 font-mono">
            {totalItems}
          </span>
          <span className="text-stone-400">{isTn ? itemName.tn : itemName.fr}</span>
        </span>
        <span className="text-stone-700">|</span>
        <span className="text-stone-400 text-[11px] font-medium">
          {isTn
            ? `صفحة ${currentPage} من ${totalPages}`
            : `Page ${currentPage} sur ${totalPages}`}
        </span>
      </div>

      {/* 2. Navigation Controls */}
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        {/* First Page button */}
        {totalPages > 3 && (
          <button
            id={`${idPrefix}-btn-first`}
            onClick={() => handlePageClick(1)}
            disabled={currentPage === 1}
            aria-label={isTn ? 'الصفحة الأولى' : 'Première page'}
            title={isTn ? 'الصفحة الأولى' : 'Première page'}
            className={`p-1.5 rounded-xl border transition cursor-pointer ${
              currentPage === 1
                ? 'opacity-30 bg-[#14100D] border-stone-800 text-stone-600 cursor-not-allowed'
                : 'bg-[#14100D] border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white active:scale-95'
            }`}
          >
            <ChevronsLeft className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Previous Page button */}
        <button
          id={`${idPrefix}-btn-prev`}
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label={isTn ? 'الصفحة السابقة' : 'Page précédente'}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-bold transition cursor-pointer text-xs ${
            currentPage === 1
              ? 'opacity-30 bg-[#14100D] border-stone-800 text-stone-600 cursor-not-allowed'
              : 'bg-[#14100D] border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white active:scale-95'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">
            {isTn ? 'السابق' : 'Précédent'}
          </span>
        </button>

        {/* Numbered Page Buttons */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((pageItem, index) => {
            if (pageItem === '...') {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="px-1.5 py-1 text-stone-500 font-bold"
                >
                  …
                </span>
              );
            }

            const pageNum = pageItem as number;
            const isActive = pageNum === currentPage;

            return (
              <button
                key={`page-${pageNum}`}
                id={`${idPrefix}-page-${pageNum}`}
                onClick={() => handlePageClick(pageNum)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-w-7 h-7 sm:min-w-8 sm:h-8 px-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center font-mono ${
                  isActive
                    ? 'bg-[#C8102E] text-white font-black shadow-xs border border-rose-600'
                    : 'bg-[#14100D] border border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white active:scale-95'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {/* Next Page button */}
        <button
          id={`${idPrefix}-btn-next`}
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label={isTn ? 'الصفحة التالية' : 'Page suivante'}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-bold transition cursor-pointer text-xs ${
            currentPage === totalPages
              ? 'opacity-30 bg-[#14100D] border-stone-800 text-stone-600 cursor-not-allowed'
              : 'bg-[#14100D] border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white active:scale-95'
          }`}
        >
          <span className="hidden sm:inline">
            {isTn ? 'التالي' : 'Suivant'}
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        {/* Last Page button */}
        {totalPages > 3 && (
          <button
            id={`${idPrefix}-btn-last`}
            onClick={() => handlePageClick(totalPages)}
            disabled={currentPage === totalPages}
            aria-label={isTn ? 'الصفحة الأخيرة' : 'Dernière page'}
            title={isTn ? 'الصفحة الأخيرة' : 'Dernière page'}
            className={`p-1.5 rounded-xl border transition cursor-pointer ${
              currentPage === totalPages
                ? 'opacity-30 bg-[#14100D] border-stone-800 text-stone-600 cursor-not-allowed'
                : 'bg-[#14100D] border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white active:scale-95'
            }`}
          >
            <ChevronsRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 3. Page Size Selector (Optional) */}
      {onPageSizeChange && pageSizeOptions.length > 1 && (
        <div className="flex items-center gap-1.5 text-stone-400 text-xs">
          <span className="hidden md:inline">
            {isTn ? 'لكل صفحة :' : 'Afficher :'}
          </span>
          <div className="flex items-center gap-1 bg-[#14100D] p-0.5 rounded-xl border border-stone-800">
            {pageSizeOptions.map((size) => (
              <button
                key={size}
                id={`${idPrefix}-size-${size}`}
                onClick={() => {
                  if (size !== pageSize) {
                    soundManager.playPop(420);
                    onPageSizeChange(size);
                    onPageChange(1);
                  }
                }}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition cursor-pointer font-mono ${
                  size === pageSize
                    ? 'bg-[#C8102E] text-white shadow-xs font-black'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
