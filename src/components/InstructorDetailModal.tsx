import React, { useState, useEffect } from 'react';
import { EvaluationResult } from '../types/instructor';
import { X, Bookmark, CheckCircle2, AlertTriangle, FileText, UserCheck, Calendar, MapPin, Award } from 'lucide-react';

interface InstructorDetailModalProps {
  result: EvaluationResult | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  instructorNotes: Record<string, string>;
  onSaveNote: (id: string, note: string) => void;
}

export const InstructorDetailModal: React.FC<InstructorDetailModalProps> = ({
  result,
  onClose,
  isBookmarked,
  onToggleBookmark,
  instructorNotes,
  onSaveNote,
}) => {
  if (!result) return null;

  const { instructor, totalScore, grade, passedMandatory, failedMandatoryReasons, evaluationDetails, matchTags } = result;
  const [noteText, setNoteText] = useState(instructorNotes[instructor.id] || '');

  useEffect(() => {
    setNoteText(instructorNotes[instructor.id] || '');
  }, [instructor.id, instructorNotes]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNoteText(val);
    onSaveNote(instructor.id, val);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-mono font-bold text-white text-sm">
              {instructor.id}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold text-white">{instructor.instructor_name} 강사 지원서</h2>
                <span className={`text-xs px-2 py-0.5 rounded font-extrabold ${
                  grade === 'S' ? 'bg-emerald-500 text-white' :
                  grade === 'A' ? 'bg-blue-500 text-white' :
                  grade === 'B' ? 'bg-indigo-500 text-white' :
                  grade === 'C' ? 'bg-amber-500 text-slate-950' : 'bg-rose-500 text-white'
                }`}>
                  {grade} 등급 ({totalScore}점)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {instructor.region} 지역 · {instructor.available_note} · 과목: {instructor.subject_note}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleBookmark(instructor.id)}
              className={`p-2 rounded-lg border text-xs font-semibold flex items-center space-x-1.5 transition ${
                isBookmarked
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-slate-950' : ''}`} />
              <span className="hidden sm:inline">{isBookmarked ? '후보 지정됨' : '후보 지정'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 max-h-[75vh] overflow-y-auto text-xs text-slate-700 space-y-5">
          
          {/* Mandatory status banner */}
          {!passedMandatory ? (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 flex items-start space-x-2.5 text-rose-800">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">필수 규칙 요건 미충족 (D등급)</h4>
                <p className="text-xs mt-1">
                  이 강사는 필수 조건인 [{failedMandatoryReasons.join(', ')}] 기준을 만족하지 못하였습니다.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-start space-x-2.5 text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">모든 필수 규칙 기준 통과</h4>
                <p className="text-xs mt-1">
                  설정한 필수 조건을 모두 만족하였으며, 총 {totalScore}점의 적합성을 기록했습니다.
                </p>
              </div>
            </div>
          )}

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <div className="text-[10px] text-slate-500 font-medium">강사 ID</div>
              <div className="font-bold text-slate-900 font-mono text-xs">{instructor.id}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-medium">지원 과목</div>
              <div className="font-bold text-slate-900 text-xs">{instructor.subject_note}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-medium">근무 희망 지역</div>
              <div className="font-bold text-slate-900 text-xs">{instructor.region}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 font-medium">수업 가능 시간</div>
              <div className="font-bold text-slate-900 text-xs">{instructor.available_note}</div>
            </div>
          </div>

          {/* Text Contents */}
          <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h4 className="font-bold text-slate-900 text-xs flex items-center space-x-1.5 mb-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>강사 자기소개 및 교육관</span>
              </h4>
              <p className="bg-slate-50 p-3 rounded-lg text-slate-800 leading-relaxed font-sans border border-slate-200">
                {instructor.intro_text}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-xs flex items-center space-x-1.5 mb-1.5">
                <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>지도 경력 및 방과후/기타 이력</span>
              </h4>
              <p className="bg-slate-50 p-3 rounded-lg text-slate-800 leading-relaxed font-sans border border-slate-200">
                {instructor.teaching_history}
              </p>
            </div>
          </div>

          {/* Rule Evaluation Breakdown Table */}
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 text-xs flex items-center space-x-1.5 mb-3">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span>규칙 기반 평가 세부 산출 내역 (Rule Evaluation Breakdown)</span>
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                    <th className="py-2 px-3">평가 규칙 항목</th>
                    <th className="py-2 px-3 text-center">획득 / 배점</th>
                    <th className="py-2 px-3">세부 매칭 및 산출 근거</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {evaluationDetails.map((detail, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {detail.ruleName}
                      </td>
                      <td className="py-2.5 px-3 text-center whitespace-nowrap font-bold">
                        <span className={detail.scoreGained > 0 ? 'text-blue-700' : 'text-slate-400'}>
                          {detail.scoreGained}
                        </span>
                        <span className="text-slate-400 text-[10px]"> / {detail.maxScore}점</span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">
                        {detail.matchedReason}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interview Memo / Notes */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 text-xs mb-1.5 flex items-center justify-between">
              <span>강사 평가자 메모 (면접 및 검토 의견)</span>
              <span className="text-[10px] text-slate-400 font-normal">자동 저장됨</span>
            </h4>
            <textarea
              value={noteText}
              onChange={handleNoteChange}
              placeholder="예: 2차 면접 대상 지정, 다문화 지원센터 상담 경력 강점, 사전 질문 준비 필요..."
              rows={3}
              className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
            />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-3.5 border-t border-slate-200 flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition"
          >
            닫기
          </button>
        </div>

      </div>
    </div>
  );
};
