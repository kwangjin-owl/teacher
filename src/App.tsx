import React, { useState, useMemo, useEffect } from 'react';
import { INSTRUCTORS_DATA } from './data/instructors';
import { RULE_PRESETS, RulePreset } from './data/presets';
import { EvaluationRuleConfig, EvaluationResult } from './types/instructor';
import { evaluateInstructor, sortEvaluationResults } from './utils/evaluator';

import { Header } from './components/Header';
import { PresetSelector } from './components/PresetSelector';
import { FilterForm } from './components/FilterForm';
import { KpiSummary } from './components/KpiSummary';
import { InstructorTable } from './components/InstructorTable';
import { InstructorCardGrid } from './components/InstructorCardGrid';
import { InstructorDetailModal } from './components/InstructorDetailModal';
import { BookmarkListModal } from './components/BookmarkListModal';
import { HelpModal } from './components/HelpModal';

export default function App() {
  // Config state (defaults to "다문화 초등 저학년 컴퓨터반" preset)
  const [config, setConfig] = useState<EvaluationRuleConfig>(RULE_PRESETS[0].config);
  const [activePresetId, setActivePresetId] = useState<string>(RULE_PRESETS[0].id);

  // UI View state
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [selectedResult, setSelectedResult] = useState<EvaluationResult | null>(null);
  const [showBookmarksModal, setShowBookmarksModal] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);

  // Bookmarks state with localStorage persistence
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('multicultural_instructor_bookmarks');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Notes state with localStorage persistence
  const [instructorNotes, setInstructorNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('multicultural_instructor_notes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('multicultural_instructor_bookmarks', JSON.stringify(Array.from(bookmarkedIds)));
    } catch {
      // ignore
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('multicultural_instructor_notes', JSON.stringify(instructorNotes));
    } catch {
      // ignore
    }
  }, [instructorNotes]);

  // Compute evaluation results for all 100 instructors
  const rawResults = useMemo(() => {
    return INSTRUCTORS_DATA.map((inst) => evaluateInstructor(inst, config));
  }, [config]);

  // Sort results
  const sortedResults = useMemo(() => {
    return sortEvaluationResults(rawResults, config.sortBy);
  }, [rawResults, config.sortBy]);

  // Bookmarked results
  const bookmarkedResults = useMemo(() => {
    return sortedResults.filter((r) => bookmarkedIds.has(r.instructor.id));
  }, [sortedResults, bookmarkedIds]);

  // Handlers
  const handleSelectPreset = (preset: RulePreset) => {
    setActivePresetId(preset.id);
    setConfig(preset.config);
  };

  const handleConfigChange = (newConfig: EvaluationRuleConfig) => {
    setActivePresetId("custom");
    setConfig(newConfig);
  };

  const handleReset = () => {
    setActivePresetId(RULE_PRESETS[0].id);
    setConfig(RULE_PRESETS[0].config);
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSaveNote = (id: string, note: string) => {
    setInstructorNotes((prev) => ({
      ...prev,
      [id]: note,
    }));
  };

  // Synchronize modal selection when config changes
  useEffect(() => {
    if (selectedResult) {
      const updated = rawResults.find((r) => r.instructor.id === selectedResult.instructor.id);
      if (updated) {
        setSelectedResult(updated);
      }
    }
  }, [rawResults, selectedResult]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      {/* Header */}
      <div>
        <Header
          totalCount={INSTRUCTORS_DATA.length}
          passedCount={rawResults.filter((r) => r.passedMandatory).length}
          topGradeCount={rawResults.filter((r) => r.grade === 'S' || r.grade === 'A').length}
          onOpenHelp={() => setShowHelpModal(true)}
          onOpenBookmarks={() => setShowBookmarksModal(true)}
          bookmarkCount={bookmarkedIds.size}
        />

        {/* Main Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
          
          {/* Preset Selector */}
          <PresetSelector
            activePresetId={activePresetId}
            onSelectPreset={handleSelectPreset}
            onReset={handleReset}
          />

          {/* Filter Form Controls (Radio, Dropdown, Text inputs, Checkboxes, Range Sliders) */}
          <FilterForm
            config={config}
            onChange={handleConfigChange}
            onReset={handleReset}
          />

          {/* KPI Summary & View Controls */}
          <KpiSummary
            results={sortedResults}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            sortBy={config.sortBy}
            onSortByChange={(sortBy) => handleConfigChange({ ...config, sortBy })}
          />

          {/* Table or Card View */}
          {viewMode === 'table' ? (
            <InstructorTable
              results={sortedResults}
              onSelectInstructor={(r) => setSelectedResult(r)}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
            />
          ) : (
            <InstructorCardGrid
              results={sortedResults}
              onSelectInstructor={(r) => setSelectedResult(r)}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
            />
          )}
        </main>
      </div>

      {/* Bottom Status Bar Footer */}
      <footer className="h-10 bg-slate-900 text-slate-400 text-[10px] flex items-center px-4 sm:px-8 justify-between flex-shrink-0 border-t border-slate-800">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
            DB 연결 상태: 정상
          </span>
          <span className="hidden sm:inline">마지막 업데이트: 2024년 1학기 기준</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Version 1.0.2-Stable</span>
          <span className="text-white font-medium">© 2024 Multicultural Ed Center</span>
        </div>
      </footer>

      {/* Detail Modal */}
      {selectedResult && (
        <InstructorDetailModal
          result={selectedResult}
          onClose={() => setSelectedResult(null)}
          isBookmarked={bookmarkedIds.has(selectedResult.instructor.id)}
          onToggleBookmark={handleToggleBookmark}
          instructorNotes={instructorNotes}
          onSaveNote={handleSaveNote}
        />
      )}

      {/* Bookmarks Candidate Modal */}
      {showBookmarksModal && (
        <BookmarkListModal
          bookmarkedResults={bookmarkedResults}
          onClose={() => setShowBookmarksModal(false)}
          onRemoveBookmark={handleToggleBookmark}
          onSelectInstructor={(r) => setSelectedResult(r)}
        />
      )}

      {/* User Help Modal */}
      {showHelpModal && (
        <HelpModal onClose={() => setShowHelpModal(false)} />
      )}
    </div>
  );
}
