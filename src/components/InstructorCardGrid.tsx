import React from 'react';
import { EvaluationResult } from '../types/instructor';
import { Bookmark, ChevronRight, AlertCircle, MapPin, Clock, BookOpen, User } from 'lucide-react';

interface InstructorCardGridProps {
  results: EvaluationResult[];
  onSelectInstructor: (result: EvaluationResult) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (id: string) => void;
}

export const InstructorCardGrid: React.FC<InstructorCardGridProps> = ({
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {results.map((r) => {
        const { instructor, totalScore, grade, passedMandatory, failedMandatoryReasons, matchTags } = r;
        const isBookmarked = bookmarkedIds.has(instructor.id);

        return (
          <div
            key={instructor.id}
            onClick={() => onSelectInstructor(r)}
            className={`bg-white rounded-lg border p-4 shadow-2xs hover:border-indigo-500 transition cursor-pointer flex flex-col justify-between ${
              !passedMandatory ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200'
            }`}
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between pb-2 mb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                    {instructor.instructor_name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
                      <span>{instructor.instructor_name}</span>
                      {getGradeBadge(grade)}
                    </h3>
                    <div className="text-[10px] text-slate-400 font-mono">{instructor.id} · {instructor.region}</div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(instructor.id);
                  }}
                  className="text-slate-300 hover:text-amber-500 p-1 transition"
                  title="북마크"
                >
                  <Bookmark
                    className={`w-4 h-4 ${isBookmarked ? 'text-amber-500 fill-amber-500' : ''}`}
                  />
                </button>
              </div>

              {/* Score Meter */}
              <div className="bg-slate-50 p-2.5 rounded border border-slate-200 mb-3">
                <div className="flex items-center justify-between text-xs mb-1 font-bold">
                  <span className="text-slate-600">평가 점수</span>
                  <span className="text-indigo-600 text-sm">{totalScore}점</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      totalScore >= 80 ? 'bg-green-500' : totalScore >= 65 ? 'bg-indigo-600' : totalScore >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${Math.max(5, totalScore)}%` }}
                  ></div>
                </div>
              </div>

              {/* Excerpt Text */}
              <div className="text-xs text-slate-700 space-y-1.5 mb-3">
                <p className="line-clamp-2 bg-slate-50 p-2 rounded text-[11px] leading-relaxed border border-slate-200">
                  <span className="font-bold text-slate-900">소개:</span> {instructor.intro_text}
                </p>
                <p className="line-clamp-2 text-[11px] text-slate-600">
                  <span className="font-bold text-slate-800">경력:</span> {instructor.teaching_history}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {!passedMandatory ? (
                  <span className="bg-rose-100 text-rose-700 text-[10px] px-2 py-0.5 rounded font-medium">
                    필수미달: {failedMandatoryReasons[0]}
                  </span>
                ) : (
                  matchTags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[10px] font-bold"
                    >
                      {tag}
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Footer Button */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 text-[11px]">
                과목: {instructor.subject_note}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectInstructor(r);
                }}
                className="inline-flex items-center space-x-1 text-indigo-600 font-bold hover:underline"
              >
                <span>상세 평가서</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
