import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Minimize2,
  Play,
  Pause,
  Minus,
  Plus,
  Highlighter,
  Share2,
} from 'lucide-react';
import {
  DEFAULT_RECITERS_BY_RIWAYA,
  buildSurahAudioUrl,
  getRiwayaConfig,
  isValidRiwayaId,
} from './data/riwayat';
import {
  TOTAL_PAGES,
  getPrimarySurahForPage,
  getSurahById,
} from './data/surahs';
import {
  fetchAyahTimings,
  findNeighborPageForAyah,
  getCachedPageData,
} from './services/mushafApi';
import type {
  AyahPolygon,
  AyahTiming,
  Bookmark,
  ClickAction,
  FitMode,
  ReadingPreferences,
  RepeatMode,
  RiwayaId,
  ThemeMode,
} from './types/mushaf';
import { TopBar } from './components/TopBar';
import { PageCanvas } from './components/PageCanvas';
import { AudioDock } from './components/AudioDock';
import { NavigationDrawer } from './components/NavigationDrawer';

const STORAGE_KEY = 'mushaf_madinah_prefs_v1';

const DEFAULT_PREFS: ReadingPreferences = {
  riwaya: 'warsh-azraq',
  recitersByRiwaya: { ...DEFAULT_RECITERS_BY_RIWAYA },
  page: 1,
  theme: 'paper',
  fitMode: 'fit-page',
  zoom: 1,
  clickAction: 'recite',
  autoTurn: true,
  repeatMode: 'off',
  playbackRate: 1,
  volume: 1,
  bookmarks: [],
};

function isValidTheme(v: string | null): v is ThemeMode {
  return v === 'paper' || v === 'white' || v === 'sepia' || v === 'night';
}

function isValidFitMode(v: string | null): v is FitMode {
  return v === 'fit-page' || v === 'fit-width' || v === 'two-page';
}

function loadInitialState(): { prefs: ReadingPreferences; initialHighlights: string[] } {
  let base: ReadingPreferences = {
    ...DEFAULT_PREFS,
    recitersByRiwaya: { ...DEFAULT_RECITERS_BY_RIWAYA },
    bookmarks: [],
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ReadingPreferences>;
      base = {
        ...base,
        ...parsed,
        riwaya: isValidRiwayaId(parsed.riwaya) ? parsed.riwaya : base.riwaya,
        page:
          typeof parsed.page === 'number' && parsed.page >= 1 && parsed.page <= TOTAL_PAGES
            ? Math.floor(parsed.page)
            : base.page,
        theme: isValidTheme(parsed.theme ?? null) ? (parsed.theme as ThemeMode) : base.theme,
        fitMode: isValidFitMode(parsed.fitMode ?? null)
          ? (parsed.fitMode as FitMode)
          : base.fitMode,
        zoom:
          typeof parsed.zoom === 'number' && parsed.zoom >= 0.5 && parsed.zoom <= 3
            ? parsed.zoom
            : base.zoom,
        recitersByRiwaya: {
          ...DEFAULT_RECITERS_BY_RIWAYA,
          ...(parsed.recitersByRiwaya ?? {}),
        },
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      };
    }
  } catch {
    // Fallback gracefully to defaults if localStorage is unavailable
  }

  // Deep-link URL query parameters override stored prefs (ideal for Free4Talk room links!)
  const params = new URLSearchParams(window.location.search);
  const initialHighlights: string[] = [];

  const qRiwaya = params.get('riwaya');
  if (isValidRiwayaId(qRiwaya)) {
    base.riwaya = qRiwaya;
  }

  const qPage = Number(params.get('page'));
  if (Number.isFinite(qPage) && qPage >= 1 && qPage <= TOTAL_PAGES) {
    base.page = Math.floor(qPage);
  }

  const qReciter = Number(params.get('reciter'));
  if (Number.isFinite(qReciter) && qReciter > 0) {
    const rw = getRiwayaConfig(base.riwaya);
    if (rw.reciters.some((r) => r.id === qReciter)) {
      base.recitersByRiwaya[base.riwaya] = qReciter;
    }
  }

  const qTheme = params.get('theme');
  if (isValidTheme(qTheme)) {
    base.theme = qTheme;
  }

  const qFit = params.get('fit');
  if (isValidFitMode(qFit)) {
    base.fitMode = qFit;
  }

  const qZoom = Number(params.get('zoom'));
  if (Number.isFinite(qZoom) && qZoom >= 0.5 && qZoom <= 3) {
    base.zoom = Math.round(qZoom * 100) / 100;
  }

  const qAyah = params.get('ayah');
  if (qAyah && /^\d{1,3}:\d{1,3}$/.test(qAyah)) {
    initialHighlights.push(qAyah);
  }

  return { prefs: base, initialHighlights };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);
  const [prefs, setPrefs] = useState<ReadingPreferences>(initial.prefs);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [highlightedKeys, setHighlightedKeys] = useState<Set<string>>(
    () => new Set(initial.initialHighlights)
  );
  const [toast, setToast] = useState<string | null>(null);

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioSurahId, setAudioSurahId] = useState<number>(() =>
    getPrimarySurahForPage(initial.prefs.page).id
  );
  const [timings, setTimings] = useState<AyahTiming[]>([]);
  const [activeAyahNumber, setActiveAyahNumber] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const pendingSeekMsRef = useRef<number | null>(null);
  const lastAutoTurnRef = useRef<string>('');
  const repeatPageAnchorRef = useRef<number>(initial.prefs.page);

  const riwayaConfig = useMemo(() => getRiwayaConfig(prefs.riwaya), [prefs.riwaya]);
  const selectedReciter = useMemo(() => {
    const preferredId = prefs.recitersByRiwaya[prefs.riwaya];
    return riwayaConfig.reciters.find((r) => r.id === preferredId) ?? riwayaConfig.reciters[0];
  }, [prefs.recitersByRiwaya, prefs.riwaya, riwayaConfig]);

  const audioUrl = useMemo(
    () => buildSurahAudioUrl(selectedReciter.server, audioSurahId),
    [selectedReciter.server, audioSurahId]
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Persist prefs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  // Keep Tailwind v4 .dark class synced with night theme
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [prefs.theme]);

  // Keep URL query parameters gently synced with riwaya & page (for easy copying from address bar!)
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('riwaya', prefs.riwaya);
    url.searchParams.set('page', String(prefs.page));
    url.searchParams.set('reciter', String(selectedReciter.id));
    window.history.replaceState({}, '', url.toString());
  }, [prefs.riwaya, prefs.page, selectedReciter.id]);

  // Fetch per-ayah millisecond timing when reciter or surah changes
  useEffect(() => {
    let active = true;
    setTimings([]);
    setActiveAyahNumber(null);

    fetchAyahTimings(selectedReciter.id, audioSurahId).then((res) => {
      if (active) setTimings(res);
    });

    return () => {
      active = false;
    };
  }, [selectedReciter.id, audioSurahId]);

  // Sync audio element volume & playbackRate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = prefs.volume;
    }
  }, [prefs.volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = prefs.playbackRate;
    }
  }, [prefs.playbackRate]);

  // Reset audio error on source change
  useEffect(() => {
    setAudioError(null);
    setCurrentTime(0);
    setDuration(0);
    lastAutoTurnRef.current = '';
  }, [audioUrl]);

  // When audioUrl changes while user was actively playing, continue smoothly
  const shouldAutoPlayOnSrcRef = useRef(false);
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.src = audioUrl;
    el.playbackRate = prefs.playbackRate;
    el.volume = prefs.volume;

    if (shouldAutoPlayOnSrcRef.current) {
      shouldAutoPlayOnSrcRef.current = false;
      setIsLoadingAudio(true);
      el.play().catch(() => {
        setIsLoadingAudio(false);
        setIsPlaying(false);
      });
    }
  }, [audioUrl]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePageChange = useCallback((nextPage: number, explicitSurahId?: number) => {
    const clamped = Math.max(1, Math.min(TOTAL_PAGES, Math.floor(nextPage)));
    setPrefs((prev) => ({ ...prev, page: clamped }));
    repeatPageAnchorRef.current = clamped;

    // When NOT actively playing, follow the page's primary surah in the player dock
    if (!isPlaying) {
      const targetSurah = explicitSurahId ?? getPrimarySurahForPage(clamped).id;
      setAudioSurahId(targetSurah);
    }
  }, [isPlaying]);

  const handleRiwayaChange = useCallback((nextRiwaya: RiwayaId) => {
    setPrefs((prev) => ({ ...prev, riwaya: nextRiwaya }));
    setActiveAyahNumber(null);
    setAudioError(null);
    if (isPlaying) {
      shouldAutoPlayOnSrcRef.current = true;
    }
    const cfg = getRiwayaConfig(nextRiwaya);
    showToast(cfg.shortLabel);
  }, [isPlaying, showToast]);

  const handleReciterChange = useCallback((reciterId: number) => {
    setPrefs((prev) => ({
      ...prev,
      recitersByRiwaya: {
        ...prev.recitersByRiwaya,
        [prev.riwaya]: reciterId,
      },
    }));
    setAudioError(null);
    if (isPlaying) {
      shouldAutoPlayOnSrcRef.current = true;
    }
  }, [isPlaying]);

  const handleTogglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;

    if (isPlaying) {
      el.pause();
      return;
    }

    setAudioError(null);
    setIsLoadingAudio(true);
    repeatPageAnchorRef.current = prefs.page;
    el.play().catch(() => {
      setIsLoadingAudio(false);
      setIsPlaying(false);
      setAudioError('Audio unavailable — tap play to retry.');
    });
  }, [isPlaying, prefs.page]);

  const handleSeek = useCallback((timeSec: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, timeSec);
    setCurrentTime(el.currentTime);
  }, []);

  const handlePrevSurah = useCallback(() => {
    if (audioSurahId <= 1) return;
    const nextSurah = audioSurahId - 1;
    shouldAutoPlayOnSrcRef.current = isPlaying;
    setAudioSurahId(nextSurah);
    setPrefs((prev) => ({ ...prev, page: getSurahById(nextSurah).startPage }));
  }, [audioSurahId, isPlaying]);

  const handleNextSurah = useCallback(() => {
    if (audioSurahId >= 114) return;
    const nextSurah = audioSurahId + 1;
    shouldAutoPlayOnSrcRef.current = isPlaying;
    setAudioSurahId(nextSurah);
    setPrefs((prev) => ({ ...prev, page: getSurahById(nextSurah).startPage }));
  }, [audioSurahId, isPlaying]);

  const handleCycleRepeat = useCallback(() => {
    const order: RepeatMode[] = ['off', 'ayah', 'page', 'surah'];
    setPrefs((prev) => {
      const idx = order.indexOf(prev.repeatMode);
      const next = order[(idx + 1) % order.length];
      if (next === 'page') {
        repeatPageAnchorRef.current = prev.page;
      }
      showToast(
        next === 'off'
          ? 'Repeat off'
          : next === 'ayah'
            ? 'Repeating current ayah'
            : next === 'page'
              ? `Repeating page ${prev.page}`
              : 'Repeating current surah'
      );
      return { ...prev, repeatMode: next };
    });
  }, [showToast]);

  const handleToggleBookmark = useCallback((pageNum: number) => {
    setPrefs((prev) => {
      const exists = prev.bookmarks.find(
        (b) => b.page === pageNum && b.riwaya === prev.riwaya
      );
      if (exists) {
        showToast(`Removed bookmark (p. ${pageNum})`);
        return {
          ...prev,
          bookmarks: prev.bookmarks.filter((b) => b.id !== exists.id),
        };
      }
      const surah = getPrimarySurahForPage(pageNum);
      const newBm: Bookmark = {
        id: `${prev.riwaya}-${pageNum}-${Date.now()}`,
        page: pageNum,
        riwaya: prev.riwaya,
        surahId: surah.id,
        label: `${surah.nameEn} · p. ${pageNum}`,
        createdAt: Date.now(),
      };
      showToast(`Bookmarked page ${pageNum}`);
      return { ...prev, bookmarks: [newBm, ...prev.bookmarks] };
    });
  }, [showToast]);

  const handleDeleteBookmark = useCallback((id: string) => {
    setPrefs((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.filter((b) => b.id !== id),
    }));
  }, []);

  // Clicking an ayah on the vector Medina Mushaf page
  const handleAyahClick = useCallback(
    async (poly: AyahPolygon, pageNumber: number) => {
      const key = `${poly.surah}:${poly.ayah}`;

      if (prefs.clickAction === 'highlight') {
        setHighlightedKeys((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
        return;
      }

      // Click-to-recite mode
      repeatPageAnchorRef.current = pageNumber;
      const el = audioRef.current;

      if (poly.surah !== audioSurahId) {
        shouldAutoPlayOnSrcRef.current = true;
        setAudioSurahId(poly.surah);
        const targetTimings = await fetchAyahTimings(selectedReciter.id, poly.surah);
        const match = targetTimings.find((t) => t.ayah === poly.ayah);
        if (match) {
          pendingSeekMsRef.current = match.start_time;
          setActiveAyahNumber(poly.ayah);
        }
        return;
      }

      const match = timings.find((t) => t.ayah === poly.ayah);
      if (match && el) {
        el.currentTime = Math.max(0, match.start_time / 1000);
        setCurrentTime(el.currentTime);
        setActiveAyahNumber(poly.ayah);
        setAudioError(null);
        setIsLoadingAudio(true);
        el.play().catch(() => {
          setIsLoadingAudio(false);
          setIsPlaying(false);
        });
      } else {
        // Fallback if timings aren't published for this reciter
        setHighlightedKeys((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
        showToast(`Highlighted ${poly.surah}:${poly.ayah}`);
      }
    },
    [audioSurahId, prefs.clickAction, selectedReciter.id, showToast, timings]
  );

  // Shareable Free4Talk deep link
  const handleShareLink = useCallback(async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('riwaya', prefs.riwaya);
    url.searchParams.set('page', String(prefs.page));
    url.searchParams.set('reciter', String(selectedReciter.id));
    url.searchParams.set('fit', prefs.fitMode);
    if (prefs.zoom !== 1) url.searchParams.set('zoom', String(prefs.zoom));
    else url.searchParams.delete('zoom');

    const firstHighlight = Array.from(highlightedKeys)[0];
    if (firstHighlight) url.searchParams.set('ayah', firstHighlight);
    else if (activeAyahNumber && activeAyahNumber > 0) {
      url.searchParams.set('ayah', `${audioSurahId}:${activeAyahNumber}`);
    } else {
      url.searchParams.delete('ayah');
    }

    const shareUrl = url.toString();
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Room link copied for Free4Talk');
    } catch {
      // Fallback copy method without prompt/alert
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Room link copied for Free4Talk');
      } catch {
        showToast('Copy the URL from your address bar');
      }
      document.body.removeChild(ta);
    }
  }, [
    activeAyahNumber,
    audioSurahId,
    highlightedKeys,
    prefs.fitMode,
    prefs.page,
    prefs.riwaya,
    prefs.zoom,
    selectedReciter.id,
    showToast,
  ]);

  // Handle audio timeupdate: sync active ayah highlight, repeat ayah/page, and auto-turn
  const handleTimeUpdate = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    const sec = el.currentTime;
    const ms = sec * 1000;
    setCurrentTime(sec);

    if (timings.length === 0) return;

    // Find current ayah timing
    const current = timings.find((t) => ms >= t.start_time && ms < t.end_time);

    // Repeat single ayah
    if (
      prefs.repeatMode === 'ayah' &&
      activeAyahNumber !== null &&
      activeAyahNumber > 0
    ) {
      const target = timings.find((t) => t.ayah === activeAyahNumber);
      if (target && ms >= target.end_time - 80) {
        el.currentTime = target.start_time / 1000;
        return;
      }
    }

    if (!current) return;
    if (current.ayah !== activeAyahNumber) {
      setActiveAyahNumber(current.ayah);

      if (current.ayah > 0) {
        const key = `${audioSurahId}:${current.ayah}`;

        // Repeat current page check
        if (prefs.repeatMode === 'page') {
          const anchorPageData = getCachedPageData(
            riwayaConfig.editionFolder,
            repeatPageAnchorRef.current
          );
          if (anchorPageData) {
            const onAnchorPage = anchorPageData.polygons.some(
              (p) => p.surah === audioSurahId && p.ayah === current.ayah
            );
            if (!onAnchorPage) {
              const firstOnPage = anchorPageData.polygons.find((p) => p.surah === audioSurahId);
              if (firstOnPage) {
                const startT = timings.find((t) => t.ayah === firstOnPage.ayah);
                if (startT) {
                  el.currentTime = startT.start_time / 1000;
                  setActiveAyahNumber(firstOnPage.ayah);
                  return;
                }
              }
            }
          }
        }

        // Auto-turn page to follow recitation
        if (prefs.autoTurn && lastAutoTurnRef.current !== key) {
          lastAutoTurnRef.current = key;
          const surahMeta = getSurahById(audioSurahId);
          findNeighborPageForAyah(
            riwayaConfig.editionFolder,
            audioSurahId,
            current.ayah,
            prefs.page,
            surahMeta.endPage
          ).then((targetPage) => {
            if (targetPage && targetPage !== prefs.page) {
              setPrefs((prev) => ({ ...prev, page: targetPage }));
            }
          });
        }
      }
    }
  }, [
    activeAyahNumber,
    audioSurahId,
    prefs.autoTurn,
    prefs.page,
    prefs.repeatMode,
    riwayaConfig.editionFolder,
    timings,
  ]);

  const handleAudioEnded = useCallback(() => {
    const el = audioRef.current;
    if (prefs.repeatMode === 'surah' && el) {
      el.currentTime = 0;
      el.play().catch(() => {});
      return;
    }
    if (audioSurahId < 114) {
      const nextSurah = audioSurahId + 1;
      shouldAutoPlayOnSrcRef.current = true;
      setAudioSurahId(nextSurah);
      if (prefs.autoTurn) {
        setPrefs((prev) => ({ ...prev, page: getSurahById(nextSurah).startPage }));
      }
    } else {
      setIsPlaying(false);
    }
  }, [audioSurahId, prefs.autoTurn, prefs.repeatMode]);

  const handleLoadedMetadata = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    setDuration(el.duration || 0);
    if (pendingSeekMsRef.current !== null) {
      el.currentTime = Math.max(0, pendingSeekMsRef.current / 1000);
      setCurrentTime(el.currentTime);
      pendingSeekMsRef.current = null;
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        if (drawerOpen) setDrawerOpen(false);
        else if (focusMode) setFocusMode(false);
        return;
      }

      if (drawerOpen) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePageChange(prefs.page + 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handlePageChange(prefs.page - 1);
      } else if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setPrefs((prev) => ({
          ...prev,
          zoom: Math.min(3, Math.round((prev.zoom + 0.1) * 100) / 100),
        }));
      } else if (e.key === '-') {
        e.preventDefault();
        setPrefs((prev) => ({
          ...prev,
          zoom: Math.max(0.5, Math.round((prev.zoom - 0.1) * 100) / 100),
        }));
      } else if (e.key === '0') {
        e.preventDefault();
        setPrefs((prev) => ({ ...prev, zoom: 1 }));
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setFocusMode((f) => !f);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        handleToggleBookmark(prefs.page);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, focusMode, handlePageChange, handleToggleBookmark, handleTogglePlay, prefs.page]);

  const bookmarkedPages = useMemo(
    () =>
      new Set(
        prefs.bookmarks.filter((b) => b.riwaya === prefs.riwaya).map((b) => b.page)
      ),
    [prefs.bookmarks, prefs.riwaya]
  );

  const activeAyahObj = useMemo(() => {
    if (activeAyahNumber !== null && activeAyahNumber > 0) {
      return { surah: audioSurahId, ayah: activeAyahNumber };
    }
    return null;
  }, [activeAyahNumber, audioSurahId]);

  const isNight = prefs.theme === 'night';

  return (
    <div
      className={`h-full w-full flex flex-col overflow-hidden transition-colors duration-200 theme-canvas-${prefs.theme}`}
    >
      {/* Hidden HTML5 Audio element for reliable MP3Quran streaming */}
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => {
          setIsPlaying(true);
          setIsLoadingAudio(false);
        }}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsLoadingAudio(true)}
        onCanPlay={() => setIsLoadingAudio(false)}
        onPlaying={() => {
          setIsLoadingAudio(false);
          setIsPlaying(true);
        }}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleAudioEnded}
        onError={() => {
          setIsLoadingAudio(false);
          setIsPlaying(false);
          setAudioError('Stream error — check connection or switch reciter.');
        }}
      />

      {!focusMode && (
        <TopBar
          riwaya={prefs.riwaya}
          theme={prefs.theme}
          fitMode={prefs.fitMode}
          zoom={prefs.zoom}
          clickAction={prefs.clickAction}
          autoTurn={prefs.autoTurn}
          highlightedCount={highlightedKeys.size}
          onRiwayaChange={handleRiwayaChange}
          onOpenIndex={() => setDrawerOpen(true)}
          onShareLink={handleShareLink}
          onEnterFocusMode={() => setFocusMode(true)}
          onThemeChange={(theme) => setPrefs((p) => ({ ...p, theme }))}
          onFitModeChange={(fitMode) => setPrefs((p) => ({ ...p, fitMode }))}
          onZoomChange={(zoom) => setPrefs((p) => ({ ...p, zoom }))}
          onClickActionChange={(clickAction: ClickAction) => {
            setPrefs((p) => ({ ...p, clickAction }));
            showToast(
              clickAction === 'highlight'
                ? 'Pointer mode: click any verse to highlight'
                : 'Play mode: click any verse to recite'
            );
          }}
          onAutoTurnChange={(autoTurn) => setPrefs((p) => ({ ...p, autoTurn }))}
          onClearHighlights={() => setHighlightedKeys(new Set())}
        />
      )}

      <PageCanvas
        page={prefs.page}
        edition={riwayaConfig.editionFolder}
        theme={prefs.theme}
        fitMode={prefs.fitMode}
        zoom={prefs.zoom}
        focusMode={focusMode}
        activeAyah={activeAyahObj}
        highlightedKeys={highlightedKeys}
        clickAction={prefs.clickAction}
        bookmarkedPages={bookmarkedPages}
        layoutNote={riwayaConfig.layoutNote}
        onPageChange={(p) => handlePageChange(p)}
        onAyahClick={handleAyahClick}
        onToggleBookmark={handleToggleBookmark}
        onZoomChange={(zoom) => setPrefs((p) => ({ ...p, zoom }))}
      />

      {/* Compact floating control pill in Free4Talk Focus Mode */}
      {focusMode && (
        <div
          className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 px-2.5 py-1.5 rounded-lg border shadow-lg backdrop-blur-md transition-opacity opacity-90 hover:opacity-100 ${
            isNight
              ? 'bg-[#121614]/90 border-stone-700 text-stone-100'
              : 'bg-[#fbf9f5]/92 border-stone-300 text-stone-900'
          }`}
        >
          <button
            type="button"
            onClick={() => handlePageChange(prefs.page + 1)}
            disabled={prefs.page >= TOTAL_PAGES}
            aria-label="Next page"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium tabular-nums px-1.5 whitespace-nowrap">
            {prefs.page} / {TOTAL_PAGES}
          </span>
          <button
            type="button"
            onClick={() => handlePageChange(prefs.page - 1)}
            disabled={prefs.page <= 1}
            aria-label="Previous page"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 disabled:opacity-30 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="w-px h-4 bg-stone-400/35 mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={() =>
              setPrefs((p) => ({
                ...p,
                zoom: Math.max(0.5, Math.round((p.zoom - 0.1) * 100) / 100),
              }))
            }
            aria-label="Zoom out"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] tabular-nums w-9 text-center">
            {Math.round(prefs.zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setPrefs((p) => ({
                ...p,
                zoom: Math.min(3, Math.round((p.zoom + 0.1) * 100) / 100),
              }))
            }
            aria-label="Zoom in"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>

          <span className="w-px h-4 bg-stone-400/35 mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={() =>
              setPrefs((p) => ({
                ...p,
                clickAction: p.clickAction === 'highlight' ? 'recite' : 'highlight',
              }))
            }
            title="Toggle Highlight Pointer"
            aria-label="Toggle Highlight Pointer"
            className={`w-8 h-8 inline-flex items-center justify-center rounded-md cursor-pointer ${
              prefs.clickAction === 'highlight'
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                : 'hover:bg-stone-500/15'
            }`}
          >
            <Highlighter className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleShareLink}
            aria-label="Share room link"
            title="Copy room link"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setFocusMode(false)}
            aria-label="Exit focus mode"
            title="Exit focus mode (Esc)"
            className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-stone-500/15 cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {!focusMode && (
        <AudioDock
          theme={prefs.theme}
          riwayaConfig={riwayaConfig}
          selectedReciter={selectedReciter}
          audioSurahId={audioSurahId}
          activeAyahNumber={activeAyahNumber}
          isPlaying={isPlaying}
          isLoading={isLoadingAudio}
          audioError={audioError}
          currentTime={currentTime}
          duration={duration}
          volume={prefs.volume}
          playbackRate={prefs.playbackRate}
          repeatMode={prefs.repeatMode}
          autoTurn={prefs.autoTurn}
          hasTimings={timings.length > 0}
          onReciterChange={handleReciterChange}
          onTogglePlay={handleTogglePlay}
          onPrevSurah={handlePrevSurah}
          onNextSurah={handleNextSurah}
          onSeek={handleSeek}
          onVolumeChange={(volume) => setPrefs((p) => ({ ...p, volume }))}
          onPlaybackRateChange={(playbackRate) => setPrefs((p) => ({ ...p, playbackRate }))}
          onCycleRepeat={handleCycleRepeat}
          onAutoTurnToggle={() => setPrefs((p) => ({ ...p, autoTurn: !p.autoTurn }))}
        />
      )}

      <NavigationDrawer
        open={drawerOpen}
        theme={prefs.theme}
        currentPage={prefs.page}
        bookmarks={prefs.bookmarks}
        onClose={() => setDrawerOpen(false)}
        onSelectPage={(p, sId) => handlePageChange(p, sId)}
        onDeleteBookmark={handleDeleteBookmark}
        onShareLink={handleShareLink}
        onEnterFocusMode={() => setFocusMode(true)}
        onEnablePointerMode={() => {
          setPrefs((p) => ({ ...p, clickAction: 'highlight' }));
          showToast('Pointer mode: click any verse to highlight');
        }}
      />

      {/* Quiet non-blocking toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 text-xs font-medium rounded-md border shadow-md pointer-events-none transition-opacity ${
            isNight
              ? 'bg-[#1c2320] border-stone-700 text-stone-100'
              : 'bg-[#1c1917] border-stone-800 text-[#fbf9f5]'
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
