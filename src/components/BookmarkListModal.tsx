import React from 'react';
import { EvaluationResult } from '../types/instructor';
import { X, Trash2, Printer, Download, Bookmark, ExternalLink } from 'lucide-react';

interface BookmarkListModalProps {
  bookmarkedResults: EvaluationResult[];
  onClose: () => void;
  onRemoveBookmark: (id: string) => void;
  onSelectInstructor: (result: EvaluationResult) => void;
}

export const BookmarkListModal: React.FC<BookmarkListModalProps> = ({
  bookmarkedResults,
  onClose,
  onRemoveBookmark,
  onSelectInstructor,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    if (bookmarkedResults.length === 0) return;

    const headers = ["ID", "이름", "평가점수", "등급", "과목", "지역", "가능시간", "주요소개", "경력"];
    const rows = bookmarkedResults.map(r => [
      r.instructor.id,
      r.instructor.instructor_name,
      r.totalScore,
      r.grade,
      `"${r.instructor.subject_note}"`,
      `"${r.instructor.region}"`,
      `"${r.instructor.available_note}"`,
      `"${r.instructor.intro_text.replace(/"/g, '""')}"`,
      `"${r.instructor.teaching_history.replace(/"/g, '""')}"`
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `면접후보강사목록_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
            <div>
              <h2 className="text-base font-bold text-white">최종 면접 검토 후보군 목록</h2>
              <p className="text-xs text-slate-400">총 {bookmarkedResults.length}명의 보관된 우수 강사 지원자</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {bookmarkedResults.length > 0 && (
              <>
                <button
                  onClick={handleExportCSV}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-1"
                >
                  <Download className="w-3.5 h-3.5 text-blue-400" />
                  <span>CSV 다운로드</span>
                </button>
                <button
                  onClick={handlePrint}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-1"
                >
                  <Printer className="w-3.5 h-3.5 text-emerald-400" />
                  <span>인쇄하기</span>
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 max-h-[70vh] overflow-y-auto text-xs text-slate-700">
          {bookmarkedResults.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-600 font-bold text-sm">지정된 면접 후보가 없습니다.</p>
              <p className="text-slate-400 text-xs mt-1">
                강사 목록 테이블에서 북마크 아이콘을 눌러 후보로 추가해 보세요.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                      <th className="py-2 px-3">ID</th>
                      <th className="py-2 px-3">이름</th>
                      <th className="py-2 px-3 text-center">점수/등급</th>
                      <th className="py-2 px-3">전문과목</th>
                      <th className="py-2 px-3">지역/시간</th>
                      <th className="py-2 px-3 text-right">관리</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookmarkedResults.map((r) => (
                      <tr key={r.instructor.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{r.instructor.id}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-900">{r.instructor.instructor_name}</td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="font-bold text-blue-700">{r.totalScore}점</span> ({r.grade}등급)
                        </td>
                        <td className="py-2.5 px-3 text-slate-800">{r.instructor.subject_note}</td>
                        <td className="py-2.5 px-3 text-slate-600">{r.instructor.region} / {r.instructor.available_note}</td>
                        <td className="py-2.5 px-3 text-right space-x-1 whitespace-nowrap">
                          <button
                            onClick={() => {
                              onClose();
                              onSelectInstructor(r);
                            }}
                            className="text-blue-600 hover:bg-blue-50 px-2 py-1 rounded font-semibold text-xs"
                          >
                            보기
                          </button>
                          <button
                            onClick={() => onRemoveBookmark(r.instructor.id)}
                            className="text-rose-600 hover:bg-rose-50 px-1.5 py-1 rounded text-xs"
                            title="해제"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-3.5 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs"
          >
            닫기
          </button>
        </div>

      </div>
    </div>
  );
};
