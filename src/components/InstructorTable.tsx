import React from 'react';
import { EvaluationResult } from '../types/instructor';
import { Bookmark, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';

interface InstructorTableProps {
  results: EvaluationResult[];
  onSelectInstructor: (result: EvaluationResult) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (id: string) => void;
}

export const InstructorTable: React.FC<InstructorTableProps> = ({
  results,
  onSelectInstructor,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const getGradeBadge = (grade: 'S' | 'A' | 'B' | 'C' | 'D') => {
    switch (grade) {
      case 'S':
        return <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded text-[10px]">최적합 (S)</span>;
      case 'A':
        return <span className="bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded text-[10px]">적합 (A)</span>;
      case 'B':
        return <span className="bg-indigo-100 text-indigo-800 font-semibold px-2 py-0.5 rounded text-[10px]">적합 (B)</span>;
      case 'C':
        return <span className="bg-amber-100 text-amber-800 font-medium px-2 py-0.5 rounded text-[10px]">보류 (C)</span>;
      case 'D':
        return <span className="bg-rose-100 text-rose-800 font-medium px-2 py-0.5 rounded text-[10px]">미달 (D)</span>;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden mb-6">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
              <th className="py-3.5 px-3 text-center w-12">북마크</th>
              <th className="py-3.5 px-3">ID</th>
              <th className="py-3.5 px-3">강사명</th>
              <th className="py-3.5 px-3">평가 등급</th>
              <th className="py-3.5 px-4">적합도 점수</th>
              <th className="py-3.5 px-4">주요 매칭 요인 & 태그</th>
              <th className="py-3.5 px-3">전문 과목</th>
              <th className="py-3.5 px-3">지역 / 가능시간</th>
              <th className="py-3.5 px-3 text-right">상세보기</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {results.map((r) => {
              const { instructor, totalScore, grade, passedMandatory, failedMandatoryReasons, matchTags } = r;
              const isBookmarked = bookmarkedIds.has(instructor.id);

              return (
                <tr
                  key={instructor.id}
                  className={`hover:bg-slate-50 transition cursor-pointer ${
                    !passedMandatory ? 'bg-rose-50/20' : ''
                  }`}
                  onClick={() => onSelectInstructor(r)}
                >
                  {/* Bookmark Button */}
                  <td className="py-3 px-3 text-center" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onToggleBookmark(instructor.id)}
                      className="text-slate-300 hover:text-amber-500 transition p-1"
                      title={isBookmarked ? "면접 후보 해제" : "면접 후보 지정"}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${
                          isBookmarked ? 'text-amber-500 fill-amber-500' : ''
                        }`}
                      />
                    </button>
                  </td>

                  {/* ID */}
                  <td className="py-3 px-3 font-mono text-slate-400 text-[11px]">
                    {instructor.id}
                  </td>

                  {/* Name */}
                  <td className="py-3 px-3 font-bold text-slate-900 whitespace-nowrap">
                    {instructor.instructor_name}
                  </td>

                  {/* Grade */}
                  <td className="py-3 px-3 whitespace-nowrap">
                    {getGradeBadge(grade)}
                  </td>

                  {/* Score */}
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 text-xs w-9">{totalScore}점</span>
                      <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            totalScore >= 80
                              ? 'bg-green-500'
                              : totalScore >= 65
                              ? 'bg-indigo-600'
                              : totalScore >= 50
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${Math.max(5, totalScore)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>

                  {/* Tags */}
                  <td className="py-3 px-4">
                    {!passedMandatory ? (
                      <div className="flex items-center space-x-1 text-rose-600 font-medium text-[11px]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>필수탈락: {failedMandatoryReasons.join(', ')}</span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {matchTags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                        {matchTags.length > 3 && (
                          <span className="text-slate-400 text-[10px] self-center">
                            +{matchTags.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Subject */}
                  <td className="py-3 px-3 font-medium text-slate-800 whitespace-nowrap">
                    {instructor.subject_note}
                  </td>

                  {/* Region / Availability */}
                  <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                    <div className="font-semibold text-slate-800">{instructor.region}</div>
                    <div className="text-[10px] text-slate-400">{instructor.available_note}</div>
                  </td>

                  {/* Details Action */}
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectInstructor(r);
                      }}
                      className="inline-flex items-center space-x-0.5 text-indigo-600 hover:text-indigo-800 font-semibold text-xs px-2.5 py-1 rounded bg-indigo-50 hover:bg-indigo-100 transition"
                    >
                      <span>평가서</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
