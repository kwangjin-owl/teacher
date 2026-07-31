import React from 'react';
import { EvaluationResult } from '../types/instructor';
import { Users, CheckCircle, Award, LayoutGrid, Table, ArrowUpDown } from 'lucide-react';

interface KpiSummaryProps {
  results: EvaluationResult[];
  viewMode: 'table' | 'cards';
  onViewModeChange: (mode: 'table' | 'cards') => void;
  sortBy: 'score_desc' | 'score_asc' | 'id_asc' | 'name_asc';
  onSortByChange: (sort: 'score_desc' | 'score_asc' | 'id_asc' | 'name_asc') => void;
}

export const KpiSummary: React.FC<KpiSummaryProps> = ({
  results,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortByChange,
}) => {
  const total = results.length;
  const passed = results.filter((r) => r.passedMandatory).length;
  const gradeS = results.filter((r) => r.grade === 'S').length;
  const gradeA = results.filter((r) => r.grade === 'A').length;
  const gradeB = results.filter((r) => r.grade === 'B').length;
  const gradeC = results.filter((r) => r.grade === 'C').length;
  const gradeD = results.filter((r) => r.grade === 'D').length;

  const avgScore =
    total > 0
      ? Math.round(results.reduce((acc, r) => acc + r.totalScore, 0) / total)
      : 0;

  return (
    <div className="space-y-4 mb-5">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-medium">전체 지원 강사</div>
            <div className="text-lg font-bold text-slate-900">{total}명</div>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-medium">필수 조건 통과</div>
            <div className="text-lg font-bold text-emerald-700">
              {passed}명 <span className="text-xs text-slate-400 font-normal">({Math.round((passed / total) * 100)}%)</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-medium">우수 (S/A 등급)</div>
            <div className="text-lg font-bold text-amber-600">
              {gradeS + gradeA}명
            </div>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <span className="text-xs font-bold">Avg</span>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-medium">평균 평가 점수</div>
            <div className="text-lg font-bold text-indigo-700">{avgScore}점</div>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-4 lg:col-span-1 bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1.5 font-medium text-slate-700">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span>S/A: {gradeS + gradeA}</span>
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-500 ml-1"></span>
            <span>B: {gradeB}</span>
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 ml-1"></span>
            <span>C: {gradeC}</span>
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 ml-1"></span>
            <span>D: {gradeD}</span>
          </div>
        </div>
      </div>

      {/* Control Bar: Sort & View Mode */}
      <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-700">정렬 방식:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1 text-slate-800 font-medium outline-none focus:border-indigo-500"
          >
            <option value="score_desc">평가 점수 높은 순 (추천)</option>
            <option value="score_asc">평가 점수 낮은 순</option>
            <option value="id_asc">강사 ID 순 (T001~)</option>
            <option value="name_asc">강사 이름 순</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-slate-500">보기 방식:</span>
          <div className="bg-slate-100 p-0.5 rounded flex items-center border border-slate-200">
            <button
              onClick={() => onViewModeChange('table')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded transition ${
                viewMode === 'table'
                  ? 'bg-indigo-600 text-white font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>테이블</span>
            </button>
            <button
              onClick={() => onViewModeChange('cards')}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded transition ${
                viewMode === 'cards'
                  ? 'bg-indigo-600 text-white font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>카드</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
