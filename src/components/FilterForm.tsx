import React from 'react';
import { EvaluationRuleConfig, GradeTarget, FocusCompetency, MatchMode } from '../types/instructor';
import { ALL_SUBJECTS, ALL_REGIONS, ALL_AVAILABILITIES } from '../data/instructors';
import { Search, Filter, SlidersHorizontal, CheckSquare, Layers, Award } from 'lucide-react';

interface FilterFormProps {
  config: EvaluationRuleConfig;
  onChange: (updated: EvaluationRuleConfig) => void;
  onReset: () => void;
}

export const FilterForm: React.FC<FilterFormProps> = ({ config, onChange, onReset }) => {
  const updateField = <K extends keyof EvaluationRuleConfig>(field: K, value: EvaluationRuleConfig[K]) => {
    onChange({
      ...config,
      presetName: "사용자 정의 규칙",
      [field]: value
    });
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-xs p-4 sm:p-5 mb-6">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            필터링 및 평가 규칙 상세 설정
          </h2>
        </div>
        <span className="text-xs bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-1 rounded font-mono font-semibold">
          현재 규칙: {config.presetName}
        </span>
      </div>

      <div className="space-y-5 text-xs text-slate-700">
        
        {/* Row 1: Target Grade & Focus Competency (Radios) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Radio Group 1: Target Grade */}
          <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
            <label className="block font-bold text-slate-900 mb-2.5 flex items-center space-x-1.5">
              <Award className="w-3.5 h-3.5 text-indigo-600" />
              <span>[라디오] 수업 대상 학년 가중치</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'low_elem', label: '초등 저학년 우선 (1~3학년)', desc: '다문화 초등저학년 핵심' },
                { id: 'all_elem', label: '초등 전학년 (1~6학년)', desc: '방과후 교실 통합' },
                { id: 'mid_adult', label: '중등 · 성인 중심', desc: '자격증 / 동아리' },
                { id: 'any', label: '학년 구분 없음', desc: '동일 평가' },
              ].map((item) => (
                <label
                  key={item.id}
                  className={`flex items-start space-x-2 p-2 rounded border cursor-pointer transition ${
                    config.targetGrade === item.id
                      ? 'bg-indigo-50/80 border-indigo-500 font-semibold text-indigo-950'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="targetGrade"
                    value={item.id}
                    checked={config.targetGrade === item.id}
                    onChange={(e) => updateField('targetGrade', e.target.value as GradeTarget)}
                    className="mt-0.5 text-indigo-600 focus:ring-0"
                  />
                  <div>
                    <div className="text-slate-900 leading-tight">{item.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Radio Group 2: Focus Competency */}
          <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
            <label className="block font-bold text-slate-900 mb-2.5 flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>[라디오] 핵심 역량 평가 주안점</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'multicultural', label: '다문화/한국어 지도시험 중심', desc: '이해속도 및 다정함' },
                { id: 'computer_digital', label: '컴퓨터/타자/실습 중심', desc: '기능 및 기기 활용' },
                { id: 'afterschool', label: '초등 방과후 경력 중심', desc: '교실 통제 및 안정감' },
                { id: 'balanced', label: '균형 배점 평가', desc: '모든 항목 동일' },
              ].map((item) => (
                <label
                  key={item.id}
                  className={`flex items-start space-x-2 p-2 rounded border cursor-pointer transition ${
                    config.focusCompetency === item.id
                      ? 'bg-indigo-50/80 border-indigo-500 font-semibold text-indigo-950'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="focusCompetency"
                    value={item.id}
                    checked={config.focusCompetency === item.id}
                    onChange={(e) => updateField('focusCompetency', e.target.value as FocusCompetency)}
                    className="mt-0.5 text-indigo-600 focus:ring-0"
                  />
                  <div>
                    <div className="text-slate-900 leading-tight">{item.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Dropdowns (Subject, Region, Availability) */}
        <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
          <label className="block font-bold text-slate-900 mb-2.5 flex items-center space-x-1.5">
            <Filter className="w-3.5 h-3.5 text-indigo-600" />
            <span>[드롭다운] 과목, 지역, 가능시간 조건 및 평가 방식</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            {/* Subject Dropdown */}
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <label className="block font-semibold text-slate-800 mb-1">수업 담당 과목 선택</label>
              <select
                value={config.selectedSubject}
                onChange={(e) => updateField('selectedSubject', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500 mb-2"
              >
                {ALL_SUBJECTS.map((subj) => (
                  <option key={subj} value={subj}>{subj}</option>
                ))}
              </select>
              <div className="flex items-center justify-between text-[11px] text-slate-600">
                <span>적용 방식:</span>
                <select
                  value={config.subjectMatchMode}
                  onChange={(e) => updateField('subjectMatchMode', e.target.value as MatchMode)}
                  className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-[11px]"
                >
                  <option value="score">점수 가산 (우대)</option>
                  <option value="filter">필수 일치 (필터)</option>
                </select>
              </div>
            </div>

            {/* Region Dropdown */}
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <label className="block font-semibold text-slate-800 mb-1">희망/근무 지역 선택</label>
              <select
                value={config.selectedRegion}
                onChange={(e) => updateField('selectedRegion', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500 mb-2"
              >
                {ALL_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>{reg}</option>
                ))}
              </select>
              <div className="flex items-center justify-between text-[11px] text-slate-600">
                <span>적용 방식:</span>
                <select
                  value={config.regionMatchMode}
                  onChange={(e) => updateField('regionMatchMode', e.target.value as MatchMode)}
                  className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-[11px]"
                >
                  <option value="score">점수 가산 (우대)</option>
                  <option value="filter">필수 일치 (필터)</option>
                </select>
              </div>
            </div>

            {/* Availability Dropdown */}
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <label className="block font-semibold text-slate-800 mb-1">수업 가능 시간 선택</label>
              <select
                value={config.selectedAvailability}
                onChange={(e) => updateField('selectedAvailability', e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500 mb-2"
              >
                {ALL_AVAILABILITIES.map((avail) => (
                  <option key={avail} value={avail}>{avail}</option>
                ))}
              </select>
              <div className="flex items-center justify-between text-[11px] text-slate-600">
                <span>적용 방식:</span>
                <select
                  value={config.availabilityMatchMode}
                  onChange={(e) => updateField('availabilityMatchMode', e.target.value as MatchMode)}
                  className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-[11px]"
                >
                  <option value="score">점수 가산 (우대)</option>
                  <option value="filter">필수 일치 (필터)</option>
                </select>
              </div>
            </div>

          </div>
        </div>

        {/* Row 3: Checkboxes (Mandatory threshold) & Search Input */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Checkboxes Group */}
          <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
            <label className="block font-bold text-slate-900 mb-2 flex items-center space-x-1.5">
              <CheckSquare className="w-3.5 h-3.5 text-rose-600" />
              <span>[체크박스] 필수 자격 조건 (미충족 시 탈락/D등급)</span>
            </label>
            <div className="space-y-2 bg-white p-2.5 rounded border border-slate-200">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.requireMulticultural}
                  onChange={(e) => updateField('requireMulticultural', e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-0"
                />
                <span className="text-slate-800">다문화 / 이주배경 / 한국어 이해 지도 경험 필수</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.requireElementary}
                  onChange={(e) => updateField('requireElementary', e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-0"
                />
                <span className="text-slate-800">초등 방과후 / 아동 지도 경력 필수</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.requireComputerSubject}
                  onChange={(e) => updateField('requireComputerSubject', e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-0"
                />
                <span className="text-slate-800">컴퓨터 / 디지털 / 코딩 관련 과목만 인정</span>
              </label>
            </div>
          </div>

          {/* Text Input: Keyword Search */}
          <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
            <label className="block font-bold text-slate-900 mb-2 flex items-center space-x-1.5">
              <Search className="w-3.5 h-3.5 text-indigo-600" />
              <span>[입력창] 키워드 및 강사명 상세 검색</span>
            </label>
            <div className="bg-white p-2.5 rounded border border-slate-200 space-y-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="지원서 키워드 입력 (예: 상담, 과제, 놀이, 1대1, 자격증, T005...)"
                  value={config.searchKeyword}
                  onChange={(e) => updateField('searchKeyword', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded pl-8 pr-3 py-1.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
              <div className="flex flex-wrap gap-1 text-[10px]">
                <span className="text-slate-500">추천 빠른 키워드:</span>
                {['상담', '놀이', '과제', '1대1', '담임 교사', '자격증'].map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => updateField('searchKeyword', kw)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded transition"
                  >
                    #{kw}
                  </button>
                ))}
                {config.searchKeyword && (
                  <button
                    type="button"
                    onClick={() => updateField('searchKeyword', '')}
                    className="text-rose-600 font-bold ml-auto"
                  >
                    지우기 ✕
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Row 4: Range Sliders (Weightings) */}
        <div className="bg-slate-50 p-3.5 rounded border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <label className="font-bold text-slate-900 flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
              <span>[슬라이더] 평가 규칙별 세부 배점 가중치 조정 (총 {config.weightMulticultural + config.weightElementary + config.weightSubject + config.weightRegionTime}점)</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-3 rounded border border-slate-200">
            <div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                <span>다문화/이주배경 경험</span>
                <span className="text-indigo-600 font-bold">{config.weightMulticultural}점</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={config.weightMulticultural}
                onChange={(e) => updateField('weightMulticultural', Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                <span>초등/아동 지도 경험</span>
                <span className="text-indigo-600 font-bold">{config.weightElementary}점</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={config.weightElementary}
                onChange={(e) => updateField('weightElementary', Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                <span>수업 과목 일치도</span>
                <span className="text-indigo-600 font-bold">{config.weightSubject}점</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={config.weightSubject}
                onChange={(e) => updateField('weightSubject', Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                <span>지역 및 시간 적합도</span>
                <span className="text-indigo-600 font-bold">{config.weightRegionTime}점</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={config.weightRegionTime}
                onChange={(e) => updateField('weightRegionTime', Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
