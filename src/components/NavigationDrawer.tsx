import React, { useMemo, useState } from 'react';
import { X, Search, Trash2, Bookmark as BookmarkIcon, Share2, Monitor, Highlighter } from 'lucide-react';
import { JUZS, SURAHS, TOTAL_PAGES, getSurahById } from '../data/surahs';
import { getRiwayaConfig } from '../data/riwayat';
import type { Bookmark, ThemeMode } from '../types/mushaf';

type DrawerTab = 'surahs' | 'juz' | 'bookmarks' | 'free4talk';

interface NavigationDrawerProps {
  open: boolean;
  theme: ThemeMode;
  currentPage: number;
  bookmarks: Bookmark[];
  onClose: () => void;
  onSelectPage: (page: number, surahId?: number) => void;
  onDeleteBookmark: (id: string) => void;
  onShareLink: () => void;
  onEnterFocusMode: () => void;
  onEnablePointerMode: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  open,
  theme,
  currentPage,
  bookmarks,
  onClose,
  onSelectPage,
  onDeleteBookmark,
  onShareLink,
  onEnterFocusMode,
  onEnablePointerMode,
}) => {
  const [tab, setTab] = useState<DrawerTab>('surahs');
  const [query, setQuery] = useState('');
  const [jumpInput, setJumpInput] = useState('');
  const isNight = theme === 'night';

  const filteredSurahs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SURAHS;
    return SURAHS.filter(
      (s) =>
        String(s.id) === q ||
        s.nameEn.toLowerCase().includes(q) ||
        s.nameAr.includes(q)
    );
  }, [query]);

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput);
    if (Number.isFinite(num) && num >= 1 && num <= TOTAL_PAGES) {
      onSelectPage(Math.floor(num));
      setJumpInput('');
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/35 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside
        aria-label="Mushaf navigation"
        className={`relative z-10 w-full max-w-[360px] h-full flex flex-col border-r shadow-2xl ${
          isNight
            ? 'bg-[#121614] border-stone-800 text-stone-100'
            : 'bg-[#fbf9f5] border-stone-200 text-stone-900'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between px-4 py-3.5 border-b ${
            isNight ? 'border-stone-800' : 'border-stone-200'
          }`}
        >
          <h2 className="font-display text-xl font-semibold tracking-tight">Index &amp; Study</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation drawer"
            className={`inline-flex items-center justify-center w-8 h-8 rounded-md cursor-pointer ${
              isNight ? 'text-stone-400 hover:bg-stone-800 hover:text-white' : 'text-stone-500 hover:bg-stone-200/70'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Direct page jump */}
        <form
          onSubmit={handleJump}
          className={`flex items-center gap-2 px-4 py-2.5 border-b ${
            isNight ? 'border-stone-800' : 'border-stone-200'
          }`}
        >
          <label htmlFor="jump-page-input" className={`text-xs whitespace-nowrap ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
            Go to page
          </label>
          <input
            id="jump-page-input"
            type="number"
            min={1}
            max={TOTAL_PAGES}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            placeholder={`${currentPage} / ${TOTAL_PAGES}`}
            className={`flex-1 min-w-0 h-8 px-2.5 text-xs tabular-nums rounded-md border ${
              isNight
                ? 'bg-[#171b19] border-stone-700 text-stone-100 placeholder:text-stone-500'
                : 'bg-white border-stone-300 text-stone-900 placeholder:text-stone-400'
            }`}
          />
          <button
            type="submit"
            className={`h-8 px-3 text-xs font-medium rounded-md cursor-pointer ${
              isNight
                ? 'bg-emerald-700 text-white hover:bg-emerald-600'
                : 'bg-[#14532d] text-white hover:bg-[#166534]'
            }`}
          >
            Go
          </button>
        </form>

        {/* Tabs */}
        <div
          className={`grid grid-cols-4 px-3 pt-2 border-b text-xs font-medium ${
            isNight ? 'border-stone-800' : 'border-stone-200'
          }`}
        >
          {(
            [
              { id: 'surahs', label: 'Surahs' },
              { id: 'juz', label: 'Juz\'' },
              { id: 'bookmarks', label: 'Saved' },
              { id: 'free4talk', label: 'Free4Talk' },
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`pb-2.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? isNight
                      ? 'border-emerald-400 text-emerald-300'
                      : 'border-[#14532d] text-[#14532d]'
                    : 'border-transparent text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto quiet-scroll">
          {tab === 'surahs' && (
            <div>
              <div className="sticky top-0 p-3 z-10 bg-inherit border-b border-stone-200/60 dark:border-stone-800/80">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search surah name or number"
                    className={`w-full h-9 pl-8 pr-3 text-xs rounded-md border ${
                      isNight
                        ? 'bg-[#171b19] border-stone-700 text-stone-100 placeholder:text-stone-500'
                        : 'bg-white border-stone-300 text-stone-900 placeholder:text-stone-400'
                    }`}
                  />
                </div>
              </div>

              <div className="divide-y divide-stone-200/60 dark:divide-stone-800/70">
                {filteredSurahs.map((s) => {
                  const isCurrent = currentPage >= s.startPage && currentPage <= s.endPage;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        onSelectPage(s.startPage, s.id);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? isNight
                            ? 'bg-emerald-950/40'
                            : 'bg-emerald-50/70'
                          : isNight
                            ? 'hover:bg-stone-900'
                            : 'hover:bg-stone-100/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-7 text-xs font-medium tabular-nums shrink-0 ${
                            isCurrent
                              ? isNight
                                ? 'text-emerald-400'
                                : 'text-[#14532d]'
                              : 'text-stone-400'
                          }`}
                        >
                          {s.id}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{s.nameEn}</div>
                          <div className={`text-[11px] tabular-nums ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                            {s.revelation === 'makki' ? 'Makki' : 'Madani'} · p. {s.startPage}
                          </div>
                        </div>
                      </div>
                      <span
                        dir="rtl"
                        className={`font-arabic text-lg shrink-0 ${
                          isNight ? 'text-stone-200' : 'text-stone-800'
                        }`}
                      >
                        {s.nameAr}
                      </span>
                    </button>
                  );
                })}
                {filteredSurahs.length === 0 && (
                  <p className="p-6 text-center text-xs text-stone-500">
                    No surahs match &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === 'juz' && (
            <div className="divide-y divide-stone-200/60 dark:divide-stone-800/70">
              {JUZS.map((j) => {
                const nextJuz = JUZS[j.id];
                const isCurrent =
                  currentPage >= j.startPage && (!nextJuz || currentPage < nextJuz.startPage);
                return (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => {
                      onSelectPage(j.startPage, j.surahId);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? isNight
                          ? 'bg-emerald-950/40'
                          : 'bg-emerald-50/70'
                        : isNight
                          ? 'hover:bg-stone-900'
                          : 'hover:bg-stone-100/80'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-7 text-xs font-medium tabular-nums ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                        {j.id}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium">Juz&apos; {j.id}</div>
                        <div className={`text-[11px] truncate ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                          {j.nameEn} {j.surahId}:{j.ayah} · p. {j.startPage}
                        </div>
                      </div>
                    </div>
                    <span dir="rtl" className={`font-arabic text-base shrink-0 ${isNight ? 'text-stone-300' : 'text-stone-700'}`}>
                      {j.nameAr}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'bookmarks' && (
            <div className="p-3">
              {bookmarks.length === 0 ? (
                <div className="py-12 px-4 text-center">
                  <BookmarkIcon className="w-6 h-6 mx-auto mb-2 text-stone-400" />
                  <p className={`text-sm font-medium mb-1 ${isNight ? 'text-stone-300' : 'text-stone-700'}`}>
                    No saved pages yet
                  </p>
                  <p className={`text-xs ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                    Click the bookmark icon at the bottom right of any page or press B.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                  {bookmarks.map((bm) => {
                    const surah = getSurahById(bm.surahId);
                    const rw = getRiwayaConfig(bm.riwaya);
                    return (
                      <div key={bm.id} className="flex items-center justify-between gap-2 py-2.5 px-1">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectPage(bm.page, bm.surahId);
                            onClose();
                          }}
                          className="flex-1 text-left min-w-0 cursor-pointer"
                        >
                          <div className="text-sm font-medium truncate">
                            {surah.nameEn} · p. <span className="tabular-nums">{bm.page}</span>
                          </div>
                          <div className={`text-[11px] truncate ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                            {rw.shortLabel}
                            {bm.ayah ? ` · Ayah ${bm.ayah}` : ''}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBookmark(bm.id)}
                          aria-label="Remove bookmark"
                          className={`p-1.5 rounded cursor-pointer ${
                            isNight ? 'text-stone-500 hover:text-rose-400' : 'text-stone-400 hover:text-rose-600'
                          }`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'free4talk' && (
            <div className="p-4 space-y-5 text-sm">
              <div>
                <h3 className="font-display text-lg font-semibold mb-1">Using with Free4Talk</h3>
                <p className={`text-xs leading-relaxed ${isNight ? 'text-stone-400' : 'text-stone-600'}`}>
                  Designed for smooth Quran study circles, recitation correction, and screen sharing over Free4Talk voice rooms.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    onEnterFocusMode();
                    onClose();
                  }}
                  className={`w-full flex items-start gap-3 p-3 rounded-md border text-left transition-colors cursor-pointer ${
                    isNight
                      ? 'border-stone-800 bg-[#171b19] hover:border-emerald-600'
                      : 'border-stone-200 bg-white hover:border-[#14532d]'
                  }`}
                >
                  <Monitor className={`w-4 h-4 mt-0.5 shrink-0 ${isNight ? 'text-emerald-400' : 'text-[#14532d]'}`} />
                  <div>
                    <div className="text-xs font-semibold">Start Focus Mode (F)</div>
                    <div className={`text-[11px] mt-0.5 ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                      Hides chrome so the Medina Mushaf fills your shared browser tab clearly.
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onEnablePointerMode();
                    onClose();
                  }}
                  className={`w-full flex items-start gap-3 p-3 rounded-md border text-left transition-colors cursor-pointer ${
                    isNight
                      ? 'border-stone-800 bg-[#171b19] hover:border-amber-500'
                      : 'border-stone-200 bg-white hover:border-amber-700'
                  }`}
                >
                  <Highlighter className={`w-4 h-4 mt-0.5 shrink-0 ${isNight ? 'text-amber-400' : 'text-amber-800'}`} />
                  <div>
                    <div className="text-xs font-semibold">Switch to Highlight Pointer</div>
                    <div className={`text-[11px] mt-0.5 ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                      Click any ayah to pin a clear highlight while explaining tajweed rules.
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onShareLink}
                  className={`w-full flex items-start gap-3 p-3 rounded-md border text-left transition-colors cursor-pointer ${
                    isNight
                      ? 'border-stone-800 bg-[#171b19] hover:border-emerald-600'
                      : 'border-stone-200 bg-white hover:border-[#14532d]'
                  }`}
                >
                  <Share2 className={`w-4 h-4 mt-0.5 shrink-0 ${isNight ? 'text-emerald-400' : 'text-[#14532d]'}`} />
                  <div>
                    <div className="text-xs font-semibold">Copy Room Deep Link</div>
                    <div className={`text-[11px] mt-0.5 ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
                      Paste into Free4Talk chat so everyone opens the exact riwaya, page, and verse.
                    </div>
                  </div>
                </button>
              </div>

              <div className={`pt-3 border-t text-xs space-y-1.5 ${isNight ? 'border-stone-800 text-stone-400' : 'border-stone-200 text-stone-600'}`}>
                <p className={`font-semibold ${isNight ? 'text-stone-200' : 'text-stone-800'}`}>Keyboard shortcuts</p>
                <div className="flex justify-between"><span>Next / Previous page</span><span className="tabular-nums font-medium">← / →</span></div>
                <div className="flex justify-between"><span>Play / Pause audio</span><span className="font-medium">Space</span></div>
                <div className="flex justify-between"><span>Zoom in / out / reset</span><span className="tabular-nums font-medium">+ / − / 0</span></div>
                <div className="flex justify-between"><span>Screen-share focus</span><span className="font-medium">F</span></div>
                <div className="flex justify-between"><span>Bookmark page</span><span className="font-medium">B</span></div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
