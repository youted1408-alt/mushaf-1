import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Share2,
  SlidersHorizontal,
  Maximize2,
  Minus,
  Plus,
  Highlighter,
  X,
} from 'lucide-react';
import { RIWAYAT } from '../data/riwayat';
import type {
  ClickAction,
  FitMode,
  RiwayaId,
  ThemeMode,
} from '../types/mushaf';
import { SettingsPopover } from './SettingsPopover';

interface TopBarProps {
  riwaya: RiwayaId;
  theme: ThemeMode;
  fitMode: FitMode;
  zoom: number;
  clickAction: ClickAction;
  autoTurn: boolean;
  highlightedCount: number;
  onRiwayaChange: (id: RiwayaId) => void;
  onOpenIndex: () => void;
  onShareLink: () => void;
  onEnterFocusMode: () => void;
  onThemeChange: (theme: ThemeMode) => void;
  onFitModeChange: (mode: FitMode) => void;
  onZoomChange: (zoom: number) => void;
  onClickActionChange: (action: ClickAction) => void;
  onAutoTurnChange: (enabled: boolean) => void;
  onClearHighlights: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  riwaya,
  theme,
  fitMode,
  zoom,
  clickAction,
  autoTurn,
  highlightedCount,
  onRiwayaChange,
  onOpenIndex,
  onShareLink,
  onEnterFocusMode,
  onThemeChange,
  onFitModeChange,
  onZoomChange,
  onClickActionChange,
  onAutoTurnChange,
  onClearHighlights,
}) => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);
  const isNight = theme === 'night';

  useEffect(() => {
    if (!settingsOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [settingsOpen]);

  return (
    <header
      className={`relative z-30 shrink-0 border-b transition-colors duration-200 ${
        isNight
          ? 'bg-[#121614] border-stone-800 text-stone-100'
          : 'bg-[#fbf9f5] border-stone-200/90 text-stone-900'
      }`}
    >
      <div className="flex items-center justify-between gap-3 sm:gap-6 px-3 sm:px-5 h-13 sm:h-14">
        {/* Zone 1: Brand wordmark + compact index trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onOpenIndex}
            aria-label="Open Surah, Juz, and Bookmarks index"
            title="Index & Bookmarks"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer shrink-0 ${
              isNight
                ? 'text-stone-300 hover:bg-stone-800 hover:text-white'
                : 'text-stone-600 hover:bg-stone-200/70 hover:text-stone-900'
            }`}
          >
            <BookOpen className="w-[18px] h-[18px]" />
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onOpenIndex();
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            Mushaf Al-Madinah
          </a>
        </div>

        {/* Zone 2: Riwaya segmented switcher (desktop inline, mobile compact select below/inline) */}
        <nav
          aria-label="Select Riwaya"
          className={`hidden lg:flex items-center gap-1 p-1 rounded-lg border shrink-0 ${
            isNight
              ? 'bg-[#0e1110] border-stone-800'
              : 'bg-stone-200/55 border-stone-200/80'
          }`}
        >
          {RIWAYAT.map((r) => {
            const active = r.id === riwaya;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onRiwayaChange(r.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? isNight
                      ? 'bg-[#1c2320] text-emerald-300 shadow-sm'
                      : 'bg-white text-[#14532d] shadow-sm'
                    : isNight
                      ? 'text-stone-400 hover:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {r.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Mobile/tablet riwaya dropdown */}
        <div className="lg:hidden min-w-0 flex-1 max-w-[165px]">
          <select
            aria-label="Select Riwaya"
            value={riwaya}
            onChange={(e) => onRiwayaChange(e.target.value as RiwayaId)}
            className={`w-full h-9 px-2 text-xs font-medium rounded-md border truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 ${
              isNight
                ? 'bg-[#171b19] border-stone-700 text-stone-100 focus-visible:outline-emerald-500'
                : 'bg-white border-stone-300 text-stone-800 focus-visible:outline-[#14532d]'
            }`}
          >
            {RIWAYAT.map((r) => (
              <option key={r.id} value={r.id}>
                {r.shortLabel}
              </option>
            ))}
          </select>
        </div>

        {/* Zone 3: Quick zoom/pointer controls + Primary Share action */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Quick zoom on medium+ screens */}
          <div className="hidden xl:flex items-center gap-0.5 mr-1">
            <button
              type="button"
              onClick={() => onZoomChange(Math.max(0.5, Math.round((zoom - 0.1) * 100) / 100))}
              aria-label="Zoom out"
              title="Zoom out (-)"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                isNight ? 'text-stone-400 hover:bg-stone-800 hover:text-white' : 'text-stone-600 hover:bg-stone-200/70'
              }`}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onZoomChange(1)}
              title="Reset zoom (0)"
              className={`min-w-[46px] h-8 px-1 text-xs font-medium tabular-nums rounded-md transition-colors cursor-pointer ${
                isNight ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => onZoomChange(Math.min(3, Math.round((zoom + 0.1) * 100) / 100))}
              aria-label="Zoom in"
              title="Zoom in (+)"
              className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer ${
                isNight ? 'text-stone-400 hover:bg-stone-800 hover:text-white' : 'text-stone-600 hover:bg-stone-200/70'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Teaching pointer clear button (only when verses are pinned) */}
          {highlightedCount > 0 && (
            <button
              type="button"
              onClick={onClearHighlights}
              title="Clear highlighted verses"
              className={`hidden sm:inline-flex items-center gap-1 h-9 px-2.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isNight
                  ? 'border-amber-700/60 bg-amber-950/50 text-amber-300 hover:bg-amber-900/50'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              <Highlighter className="w-3.5 h-3.5" />
              <span className="tabular-nums">{highlightedCount}</span>
              <X className="w-3 h-3" />
            </button>
          )}

          {/* Display / Zoom / Pointer settings */}
          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((o) => !o)}
              aria-label="Display and zoom settings"
              title="Display & Zoom"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer ${
                settingsOpen
                  ? isNight
                    ? 'bg-stone-800 text-white'
                    : 'bg-stone-200 text-stone-900'
                  : isNight
                    ? 'text-stone-300 hover:bg-stone-800 hover:text-white'
                    : 'text-stone-600 hover:bg-stone-200/70 hover:text-stone-900'
              }`}
            >
              <SlidersHorizontal className="w-[17px] h-[17px]" />
            </button>
            {settingsOpen && (
              <SettingsPopover
                theme={theme}
                fitMode={fitMode}
                zoom={zoom}
                clickAction={clickAction}
                autoTurn={autoTurn}
                onThemeChange={onThemeChange}
                onFitModeChange={onFitModeChange}
                onZoomChange={onZoomChange}
                onClickActionChange={onClickActionChange}
                onAutoTurnChange={onAutoTurnChange}
              />
            )}
          </div>

          {/* Screen-share / Free4Talk Focus Mode */}
          <button
            type="button"
            onClick={onEnterFocusMode}
            aria-label="Enter Free4Talk screen-share focus mode"
            title="Screen-Share Focus Mode (F)"
            className={`hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer ${
              isNight
                ? 'text-stone-300 hover:bg-stone-800 hover:text-white'
                : 'text-stone-600 hover:bg-stone-200/70 hover:text-stone-900'
            }`}
          >
            <Maximize2 className="w-[17px] h-[17px]" />
          </button>

          {/* Primary action: Share deep link for Free4Talk */}
          <button
            type="button"
            onClick={onShareLink}
            title="Copy link to current riwaya & page for Free4Talk"
            className={`inline-flex items-center gap-1.5 h-9 px-3 sm:px-3.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isNight
                ? 'bg-emerald-700 text-white hover:bg-emerald-600'
                : 'bg-[#14532d] text-white hover:bg-[#166534]'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share Link</span>
          </button>
        </div>
      </div>
    </header>
  );
};
