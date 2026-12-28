import React from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import type { ClickAction, FitMode, ThemeMode } from '../types/mushaf';

interface SettingsPopoverProps {
  theme: ThemeMode;
  fitMode: FitMode;
  zoom: number;
  clickAction: ClickAction;
  autoTurn: boolean;
  onThemeChange: (theme: ThemeMode) => void;
  onFitModeChange: (mode: FitMode) => void;
  onZoomChange: (zoom: number) => void;
  onClickActionChange: (action: ClickAction) => void;
  onAutoTurnChange: (enabled: boolean) => void;
}

const THEMES: { id: ThemeMode; label: string; swatch: string }[] = [
  { id: 'paper', label: 'Paper', swatch: 'bg-[#fcfaf4] border-stone-300' },
  { id: 'white', label: 'Crisp', swatch: 'bg-white border-stone-300' },
  { id: 'sepia', label: 'Sepia', swatch: 'bg-[#f3e8cf] border-amber-300/70' },
  { id: 'night', label: 'Night', swatch: 'bg-[#171b19] border-stone-600' },
];

const FIT_MODES: { id: FitMode; label: string }[] = [
  { id: 'fit-page', label: 'Fit Page' },
  { id: 'fit-width', label: 'Fit Width' },
  { id: 'two-page', label: 'Two-Page' },
];

export const SettingsPopover: React.FC<SettingsPopoverProps> = ({
  theme,
  fitMode,
  zoom,
  clickAction,
  autoTurn,
  onThemeChange,
  onFitModeChange,
  onZoomChange,
  onClickActionChange,
  onAutoTurnChange,
}) => {
  const isNight = theme === 'night';

  return (
    <div
      className={`absolute right-0 top-11 w-[290px] rounded-lg border p-4 z-50 shadow-lg transition-colors ${
        isNight
          ? 'bg-[#161b19] border-stone-700 text-stone-100'
          : 'bg-[#fbf9f5] border-stone-200 text-stone-900'
      }`}
    >
      {/* Page Layout */}
      <div className="mb-4">
        <p className={`text-xs font-medium mb-2 ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
          Page layout
        </p>
        <div
          className={`grid grid-cols-3 gap-1 p-1 rounded-md border ${
            isNight ? 'bg-[#0e1110] border-stone-800' : 'bg-stone-200/55 border-stone-200'
          }`}
        >
          {FIT_MODES.map((m) => {
            const active = fitMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onFitModeChange(m.id)}
                className={`py-1.5 px-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? isNight
                      ? 'bg-[#202724] text-emerald-300'
                      : 'bg-white text-[#14532d] shadow-sm'
                    : isNight
                      ? 'text-stone-400 hover:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zoom control */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className={`text-xs font-medium ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
            Zoom
          </p>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold tabular-nums">{Math.round(zoom * 100)}%</span>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => onZoomChange(1)}
                title="Reset zoom"
                className={`p-0.5 rounded cursor-pointer ${
                  isNight ? 'text-stone-400 hover:text-white' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onZoomChange(Math.max(0.5, Math.round((zoom - 0.1) * 100) / 100))}
            aria-label="Zoom out"
            className={`w-8 h-8 inline-flex items-center justify-center rounded-md border cursor-pointer shrink-0 ${
              isNight
                ? 'border-stone-700 text-stone-300 hover:bg-stone-800'
                : 'border-stone-300 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <input
            type="range"
            min={50}
            max={300}
            step={5}
            value={Math.round(zoom * 100)}
            onChange={(e) => onZoomChange(Number(e.target.value) / 100)}
            aria-label="Zoom percentage"
            className="flex-1 accent-[#14532d] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => onZoomChange(Math.min(3, Math.round((zoom + 0.1) * 100) / 100))}
            aria-label="Zoom in"
            className={`w-8 h-8 inline-flex items-center justify-center rounded-md border cursor-pointer shrink-0 ${
              isNight
                ? 'border-stone-700 text-stone-300 hover:bg-stone-800'
                : 'border-stone-300 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Paper theme */}
      <div className="mb-4">
        <p className={`text-xs font-medium mb-2 ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
          Page theme
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(t.id)}
                className={`flex flex-col items-center gap-1 py-2 px-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? isNight
                      ? 'border-emerald-500 bg-[#1e2622] text-emerald-300'
                      : 'border-[#14532d] bg-emerald-50/60 text-[#14532d]'
                    : isNight
                      ? 'border-stone-800 text-stone-400 hover:border-stone-600'
                      : 'border-stone-200 text-stone-600 hover:border-stone-400'
                }`}
              >
                <span className={`w-4 h-4 rounded-full border ${t.swatch}`} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verse click behavior (great for Free4Talk teachers!) */}
      <div className="mb-3 pt-3 border-t border-stone-200/70 dark:border-stone-800">
        <p className={`text-xs font-medium mb-2 ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
          When clicking a verse
        </p>
        <div
          className={`grid grid-cols-2 gap-1 p-1 rounded-md border ${
            isNight ? 'bg-[#0e1110] border-stone-800' : 'bg-stone-200/55 border-stone-200'
          }`}
        >
          <button
            type="button"
            onClick={() => onClickActionChange('recite')}
            className={`py-1.5 px-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              clickAction === 'recite'
                ? isNight
                  ? 'bg-[#202724] text-emerald-300'
                  : 'bg-white text-[#14532d] shadow-sm'
                : isNight
                  ? 'text-stone-400 hover:text-stone-100'
                  : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Play verse
          </button>
          <button
            type="button"
            onClick={() => onClickActionChange('highlight')}
            className={`py-1.5 px-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              clickAction === 'highlight'
                ? isNight
                  ? 'bg-[#202724] text-amber-300'
                  : 'bg-white text-amber-900 shadow-sm'
                : isNight
                  ? 'text-stone-400 hover:text-stone-100'
                  : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Highlight pointer
          </button>
        </div>
      </div>

      {/* Auto-turn toggle */}
      <label className="flex items-center justify-between gap-2 pt-2 cursor-pointer select-none">
        <span className={`text-xs ${isNight ? 'text-stone-300' : 'text-stone-700'}`}>
          Auto-turn pages with audio
        </span>
        <input
          type="checkbox"
          checked={autoTurn}
          onChange={(e) => onAutoTurnChange(e.target.checked)}
          className="w-4 h-4 accent-[#14532d] cursor-pointer"
        />
      </label>
    </div>
  );
};
