import React from 'react';
import { RULE_PRESETS, RulePreset } from '../data/presets';
import { EvaluationRuleConfig } from '../types/instructor';
import { Sparkles, ShieldAlert, Code, Globe, RotateCcw } from 'lucide-react';

interface PresetSelectorProps {
  activePresetId: string;
  onSelectPreset: (preset: RulePreset) => void;
  onReset: () => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  activePresetId,
  onSelectPreset,
  onReset,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-4 h-4 text-rose-500" />;
      case 'Code':
        return <Code className="w-4 h-4 text-blue-500" />;
      case 'Globe':
        return <Globe className="w-4 h-4 text-emerald-500" />;
      default:
        return <Sparkles className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-xs mb-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-3 border-b border-slate-100 gap-2">
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            필터링 규칙 설정
          </span>
          <h2 className="text-sm font-bold text-slate-900 mt-0.5">
            수업 목적별 평가 규칙 시나리오 선택
          </h2>
        </div>
        <button
          onClick={onReset}
          className="self-start sm:self-auto inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-800 transition px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 font-medium"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>규칙 초기화</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {RULE_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-3 rounded border transition text-xs flex flex-col justify-between ${
                isActive
                  ? 'border-indigo-600 bg-indigo-50/90 ring-1 ring-indigo-600/30'
                  : 'border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center space-x-2 font-bold text-slate-900 mb-1">
                  {getIcon(preset.iconName)}
                  <span className="truncate">{preset.title}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px] line-clamp-2">
                  {preset.description}
                </p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500">
                <span>
                  {preset.config.requireMulticultural || preset.config.requireElementary
                    ? '필수조건 포함'
                    : '가중치 평가'}
                </span>
                <span className={`font-semibold ${isActive ? 'text-indigo-700 font-bold' : 'text-slate-400'}`}>
                  {isActive ? '적용됨 ✓' : '적용하기'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
