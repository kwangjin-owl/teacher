import React from 'react';
import { X, HelpCircle, CheckCircle2, Sliders, ShieldCheck } from 'lucide-react';

interface HelpModalProps {
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <HelpCircle className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-white">강사 지원서 규칙 기반 평가 시스템 사용 가이드</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto text-xs text-slate-700 space-y-4">
          
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 leading-relaxed text-blue-900">
            <h3 className="font-bold text-sm mb-1">💡 평가 시스템의 핵심 원리</h3>
            <p className="text-xs">
              본 시스템은 100명의 강사 지원 데이터(소개글, 방과후 지도 경력, 과목, 지역, 가능시간)를 바탕으로,
              <strong> 규칙 산출 알고리즘(Rule-Based Logic)</strong>을 적용하여 0~100점 점수 및 S/A/B/C/D 등급을 자동 계산합니다.
            </p>
          </div>

          <div className="space-y-3">
            <div className="border border-slate-200 rounded-lg p-3">
              <h4 className="font-bold text-slate-900 text-xs mb-1 flex items-center space-x-1.5">
                <Sliders className="w-3.5 h-3.5 text-blue-600" />
                <span>1. 추천 프리셋 활용 (1-Click Preset)</span>
              </h4>
              <p className="text-slate-600 leading-relaxed">
                상단의 프리셋 버튼을 통해 <strong>[현재 수업] 다문화 초등 저학년 컴퓨터반</strong>, <strong>[향후 수업] 코딩/자격증반</strong> 등 수업 목적에 적합한 가중치 규칙을 한 번의 클릭으로 자동 설정할 수 있습니다.
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg p-3">
              <h4 className="font-bold text-slate-900 text-xs mb-1 flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>2. 세부 양식 조절 (라디오, 드롭다운, 체크박스)</span>
              </h4>
              <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                <li><strong>라디오 버튼:</strong> 대상 학년(초등 저학년 우선/전학년) 및 핵심 우대 영역 선택</li>
                <li><strong>드롭다운:</strong> 과목, 근무 지역, 수업 가능 시간 선택 및 필터/점수가산 모드 설정</li>
                <li><strong>체크박스:</strong> 다문화 경력 필수, 초등경력 필수 등 필수 통과 요건 지정 (미충족 시 탈락/D등급)</li>
                <li><strong>입력창:</strong> 특정 키워드(예: '상담', '놀이', '1대1') 실시간 매칭 가산점</li>
              </ul>
            </div>

            <div className="border border-slate-200 rounded-lg p-3">
              <h4 className="font-bold text-slate-900 text-xs mb-1 flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                <span>3. 산출 결과 및 상세 평가서 확인</span>
              </h4>
              <p className="text-slate-600 leading-relaxed">
                각 강사의 행을 클릭하거나 [평가서] 버튼을 누르면 세부 항목별 획득 점수 및 근거 사유를 투명하게 확인할 수 있으며, 면접 후보군으로 북마크하여 CSV 다운로드 및 인쇄할 수 있습니다.
              </p>
            </div>
          </div>

        </div>

        <div className="bg-slate-50 p-3.5 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs"
          >
            확인 및 시작
          </button>
        </div>

      </div>
    </div>
  );
};
