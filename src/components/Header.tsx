import React from 'react';
import { Users, FileText, CheckCircle2, Sliders, HelpCircle } from 'lucide-react';

interface HeaderProps {
  totalCount: number;
  passedCount: number;
  topGradeCount: number;
  onOpenHelp: () => void;
  onOpenBookmarks: () => void;
  bookmarkCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  totalCount,
  passedCount,
  topGradeCount,
  onOpenHelp,
  onOpenBookmarks,
  bookmarkCount,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-sm flex items-center justify-center text-white font-bold text-sm shadow-xs">
            M
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <span>다문화 교육 강사 채용 평가 시스템</span>
              <span className="text-slate-400 font-normal text-xs sm:text-sm hidden sm:inline">Admin Dashboard</span>
            </h1>
            <p className="text-[11px] text-slate-500">
              2024년 1학기 초등저학년 과목 · 총 {totalCount}명 실시간 규칙 산출 및 맞춤 매칭
            </p>
          </div>
        </div>

        {/* Action Buttons & Quick Stats */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenBookmarks}
            className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-600" />
            <span>면접 후보군</span>
            {bookmarkCount > 0 && (
              <span className="ml-1 bg-indigo-600 text-white font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                {bookmarkCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenHelp}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
            title="평가 규칙 가이드"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">평가 규칙 도움말</span>
          </button>
        </div>
      </div>
    </header>
  );
};
