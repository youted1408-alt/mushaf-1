import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RefreshCw, Bookmark as BookmarkIcon } from 'lucide-react';
import { fetchMushafPageData, preloadAdjacentPages } from '../services/mushafApi';
import { getJuzForPage, getSurahsOnPage, TOTAL_PAGES } from '../data/surahs';
import type {
  AyahPolygon,
  ClickAction,
  FitMode,
  MushafEditionFolder,
  MushafPageData,
  ThemeMode,
} from '../types/mushaf';

interface SinglePageSheetProps {
  pageNumber: number;
  edition: MushafEditionFolder;
  theme: ThemeMode;
  widthPx: number;
  activeAyah: { surah: number; ayah: number } | null;
  highlightedKeys: Set<string>;
  clickAction: ClickAction;
  isBookmarked: boolean;
  onAyahClick: (poly: AyahPolygon, pageNumber: number) => void;
  onToggleBookmark?: (pageNumber: number) => void;
  showRunningHeader: boolean;
}

const SinglePageSheet: React.FC<SinglePageSheetProps> = ({
  pageNumber,
  edition,
  theme,
  widthPx,
  activeAyah,
  highlightedKeys,
  clickAction,
  isBookmarked,
  onAyahClick,
  onToggleBookmark,
  showRunningHeader,
}) => {
  const [data, setData] = useState<MushafPageData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);
    setUsedFallback(false);

    fetchMushafPageData(edition, pageNumber)
      .then((res) => {
        if (!active) return;
        setData(res);
        setImgSrc(res.svgUrl);
        setImgLoaded(false);
        preloadAdjacentPages(edition, pageNumber);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load page.');
      });

    return () => {
      active = false;
    };
  }, [edition, pageNumber, retryCount]);

  // If browser already decoded the cached/blob SVG before onLoad attached, reveal immediately
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [imgSrc]);

  const handleImgError = () => {
    if (data && !usedFallback && data.fallbackUrl && imgSrc !== data.fallbackUrl) {
      setUsedFallback(true);
      setImgSrc(data.fallbackUrl);
      return;
    }
    setError(`Could not display page ${pageNumber}.`);
  };

  const surahs = useMemo(() => getSurahsOnPage(pageNumber), [pageNumber]);
  const juz = useMemo(() => getJuzForPage(pageNumber), [pageNumber]);
  const isNight = theme === 'night';

  const surahLabel =
    surahs.length > 1
      ? `${surahs[0].nameAr} · ${surahs[surahs.length - 1].nameAr}`
      : surahs[0]?.nameAr ?? '';
  const surahEnLabel =
    surahs.length > 1
      ? `${surahs[0].nameEn} – ${surahs[surahs.length - 1].nameEn}`
      : surahs[0]?.nameEn ?? '';

  const aspectRatio = data?.aspectRatio ?? 345 / 550;
  const pageHeightPx = Math.round(widthPx / aspectRatio);
  const headerFontSize = Math.max(11, Math.min(14, Math.round(widthPx * 0.022)));

  return (
    <article
      className={`relative flex flex-col shrink-0 rounded-md border transition-colors duration-200 theme-page-${theme}`}
      style={{ width: `${Math.round(widthPx)}px` }}
      aria-label={`Mushaf page ${pageNumber}`}
    >
      {showRunningHeader && (
        <div
          className={`flex items-center justify-between gap-3 px-4 sm:px-5 pt-2.5 pb-1.5 border-b select-none ${
            isNight
              ? 'border-stone-800/80 text-stone-400'
              : 'border-stone-200/70 text-stone-500'
          }`}
          style={{ fontSize: `${headerFontSize}px` }}
        >
          <span className="whitespace-nowrap truncate tabular-nums">
            Juz&apos; {juz.id}
          </span>
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate font-normal hidden sm:inline">{surahEnLabel}</span>
            <span
              className={`font-arabic text-[1.15em] leading-none shrink-0 ${
                isNight ? 'text-stone-300' : 'text-stone-700'
              }`}
              dir="rtl"
            >
              {surahLabel}
            </span>
          </div>
        </div>
      )}

      {/* Exact aspect-ratio artwork container so SVG overlay aligns sub-pixel at all zooms */}
      <div
        className="relative w-full select-none overflow-hidden"
        style={{
          height: `${pageHeightPx}px`,
        }}
      >
        {!error && data && imgSrc && (
          <>
            <img
              ref={imgRef}
              src={imgSrc}
              alt={`Medina Mushaf page ${pageNumber} — ${surahEnLabel}`}
              referrerPolicy="no-referrer"
              draggable={false}
              onLoad={() => setImgLoaded(true)}
              onError={handleImgError}
              className={`absolute inset-0 w-full h-full object-fill pointer-events-none select-none transition-opacity duration-150 theme-svg-${theme} ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <svg
              viewBox={data.viewBox}
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              role="group"
              aria-label={`Interactive verses on page ${pageNumber}`}
            >
              {data.polygons.map((poly) => {
                const key = `${poly.surah}:${poly.ayah}`;
                const isReciting =
                  activeAyah !== null &&
                  activeAyah.surah === poly.surah &&
                  activeAyah.ayah === poly.ayah;
                const isHighlighted = highlightedKeys.has(key);
                const isHovered = hoveredId === poly.id;

                let fill = 'transparent';
                let fillOpacity = 0;
                let stroke = 'none';
                let strokeWidth = 0;

                if (isReciting) {
                  fill = isNight ? '#4ade80' : '#14532d';
                  fillOpacity = isNight ? 0.2 : 0.14;
                  stroke = isNight ? '#4ade80' : '#14532d';
                  strokeWidth = 0.7;
                } else if (isHighlighted) {
                  fill = isNight ? '#eab308' : '#b45309';
                  fillOpacity = isNight ? 0.24 : 0.18;
                  stroke = isNight ? '#facc15' : '#92400e';
                  strokeWidth = 0.8;
                } else if (isHovered) {
                  fill = isNight ? '#94a3b8' : '#57534e';
                  fillOpacity = isNight ? 0.14 : 0.08;
                }

                return (
                  <path
                    key={poly.id}
                    d={poly.d}
                    fill={fill}
                    fillOpacity={fillOpacity}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeOpacity={0.45}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-[fill-opacity,fill] duration-150 focus:outline-none"
                    onMouseEnter={() => setHoveredId(poly.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onAyahClick(poly, pageNumber)}
                  >
                    <title>
                      {`Surah ${poly.surah}, Ayah ${poly.ayah} · ${
                        clickAction === 'recite' ? 'Click to recite' : 'Click to highlight'
                      }`}
                    </title>
                  </path>
                );
              })}
            </svg>
          </>
        )}

        {/* Loading skeleton matching printed 15-line rhythm */}
        {!error && (!data || !imgLoaded) && (
          <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-10 pointer-events-none">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className={`h-2.5 rounded-sm animate-pulse ${
                  isNight ? 'bg-stone-800/80' : 'bg-stone-200/70'
                }`}
                style={{ width: i === 0 || i === 14 ? '78%' : i % 4 === 0 ? '92%' : '100%' }}
              />
            ))}
          </div>
        )}

        {/* Error state with direct retry */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <p className={`text-sm font-medium ${isNight ? 'text-stone-200' : 'text-stone-700'}`}>
              Could not load page {pageNumber}.
            </p>
            <p className={`text-xs max-w-[260px] ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
              {error}
            </p>
            <button
              type="button"
              onClick={() => setRetryCount((c) => c + 1)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                isNight
                  ? 'border-stone-700 text-stone-200 hover:bg-stone-800'
                  : 'border-stone-300 text-stone-800 hover:bg-stone-100'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Subtle footer folio number */}
      <div
        className={`flex items-center justify-between px-4 sm:px-5 py-2 border-t select-none text-xs ${
          isNight
            ? 'border-stone-800/80 text-stone-400'
            : 'border-stone-200/70 text-stone-500'
        }`}
      >
        <span className="w-6" aria-hidden="true" />
        <span className="tabular-nums font-medium">{pageNumber}</span>
        {onToggleBookmark ? (
          <button
            type="button"
            onClick={() => onToggleBookmark(pageNumber)}
            aria-label={isBookmarked ? `Remove bookmark for page ${pageNumber}` : `Bookmark page ${pageNumber}`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark page'}
            className={`inline-flex items-center justify-center w-6 h-6 rounded transition-colors cursor-pointer ${
              isBookmarked
                ? isNight
                  ? 'text-emerald-400'
                  : 'text-[#14532d]'
                : isNight
                  ? 'text-stone-500 hover:text-stone-200'
                  : 'text-stone-400 hover:text-stone-800'
            }`}
          >
            <BookmarkIcon className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        ) : (
          <span className="w-6" aria-hidden="true" />
        )}
      </div>
    </article>
  );
};

interface PageCanvasProps {
  page: number;
  edition: MushafEditionFolder;
  theme: ThemeMode;
  fitMode: FitMode;
  zoom: number;
  focusMode: boolean;
  activeAyah: { surah: number; ayah: number } | null;
  highlightedKeys: Set<string>;
  clickAction: ClickAction;
  bookmarkedPages: Set<number>;
  layoutNote?: string;
  onPageChange: (page: number) => void;
  onAyahClick: (poly: AyahPolygon, pageNumber: number) => void;
  onToggleBookmark: (pageNumber: number) => void;
  onZoomChange: (nextZoom: number) => void;
}

export const PageCanvas: React.FC<PageCanvasProps> = ({
  page,
  edition,
  theme,
  fitMode,
  zoom,
  focusMode,
  activeAyah,
  highlightedKeys,
  clickAction,
  bookmarkedPages,
  layoutNote,
  onPageChange,
  onAyahClick,
  onToggleBookmark,
  onZoomChange,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1024, height: 700 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      setSize({ width: el.clientWidth, height: el.clientHeight });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Determine whether we actually render 2 pages (need decent viewport width)
  const isTwoPageActive = fitMode === 'two-page' && size.width >= 820;

  // Authentic Medina Mushaf RTL spread pairing:
  // Page 1 stands alone on the right; 2 & 3 pair (3 right, 2 left); etc.
  const pagesToShow = useMemo(() => {
    if (!isTwoPageActive) return [page];
    if (page === 1) return [1];
    const rightOdd = page % 2 === 1 ? page : Math.min(TOTAL_PAGES, page + 1);
    const leftEven = rightOdd - 1;
    // Note: rendered inside flex-row (left-to-right), so [leftEven, rightOdd] puts even on left, odd on right
    if (leftEven >= 1 && rightOdd <= TOTAL_PAGES) {
      return [leftEven, rightOdd];
    }
    return [page];
  }, [isTwoPageActive, page]);

  // Step size matches spread mode
  const goNext = () => {
    if (isTwoPageActive) {
      const target = page === 1 ? 2 : Math.min(TOTAL_PAGES, (page % 2 === 1 ? page : page + 1) + 1);
      onPageChange(target);
    } else {
      onPageChange(Math.min(TOTAL_PAGES, page + 1));
    }
  };

  const goPrev = () => {
    if (isTwoPageActive) {
      const target =
        page <= 3 ? 1 : Math.max(1, (page % 2 === 1 ? page : page + 1) - 2);
      onPageChange(target);
    } else {
      onPageChange(Math.max(1, page - 1));
    }
  };

  // Compute crisp base page width (in px) before zoom multiplier
  const isMobile = size.width < 640;
  const sidePadding = focusMode ? (isMobile ? 12 : 40) : isMobile ? 12 : 96;
  const verticalPadding = focusMode ? 24 : 36;
  const chromeHeight = 76; // running header + footer folio
  const aspect = 345 / 550;
  const gapPx = pagesToShow.length === 2 ? 20 : 0;

  const availW = Math.max(260, size.width - sidePadding);
  const availH = Math.max(300, size.height - verticalPadding);

  let basePageWidth: number;
  if (fitMode === 'fit-width') {
    basePageWidth = Math.min(availW, 1080);
  } else if (pagesToShow.length === 2) {
    const maxWByWidth = (availW - gapPx) / 2;
    const maxWByHeight = (availH - chromeHeight) * aspect;
    basePageWidth = Math.max(260, Math.min(maxWByWidth, maxWByHeight));
  } else {
    const maxWByWidth = availW;
    const maxWByHeight = (availH - chromeHeight) * aspect;
    basePageWidth = Math.max(240, Math.min(maxWByWidth, maxWByHeight));
  }

  const effectiveWidth = basePageWidth * zoom;
  const isNight = theme === 'night';

  // Ctrl/Cmd + wheel smooth zoom
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      const next = Math.max(0.5, Math.min(3, Math.round((zoom + delta) * 100) / 100));
      onZoomChange(next);
    }
  };

  // Touch swipe for RTL page turning (only when not heavily zoomed)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoom > 1.05 || e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || zoom > 1.05) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      // Swipe right -> next page (RTL Arabic reading direction!)
      if (dx > 0) goNext();
      else goPrev();
    }
  };

  const canGoNext = pagesToShow[0] < TOTAL_PAGES && pagesToShow[pagesToShow.length - 1] < TOTAL_PAGES;
  const canGoPrev = pagesToShow[0] > 1;

  return (
    <main
      ref={viewportRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative flex-1 min-h-0 overflow-auto quiet-scroll transition-colors duration-200 theme-canvas-${theme}`}
    >
      {/* Left arrow = Next Page (RTL Mushaf book direction) */}
      <button
        type="button"
        onClick={goNext}
        disabled={!canGoNext}
        aria-label="Next page"
        title="Next page (←)"
        className={`hidden sm:flex fixed left-3 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-10 h-14 rounded-md border transition-all duration-150 cursor-pointer disabled:opacity-25 disabled:pointer-events-none ${
          isNight
            ? 'bg-[#171b19]/85 border-stone-800 text-stone-300 hover:text-white hover:bg-[#1f2622]'
            : 'bg-[#fcfaf4]/85 border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-white'
        } ${focusMode ? 'opacity-40 hover:opacity-100' : ''}`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right arrow = Previous Page (RTL Mushaf book direction) */}
      <button
        type="button"
        onClick={goPrev}
        disabled={!canGoPrev}
        aria-label="Previous page"
        title="Previous page (→)"
        className={`hidden sm:flex fixed right-3 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-10 h-14 rounded-md border transition-all duration-150 cursor-pointer disabled:opacity-25 disabled:pointer-events-none ${
          isNight
            ? 'bg-[#171b19]/85 border-stone-800 text-stone-300 hover:text-white hover:bg-[#1f2622]'
            : 'bg-[#fcfaf4]/85 border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-white'
        } ${focusMode ? 'opacity-40 hover:opacity-100' : ''}`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Centered page container */}
      <div className="min-h-full min-w-full flex flex-col items-center justify-center py-3 sm:py-4 px-2 sm:px-14">
        {layoutNote && !focusMode && (
          <p
            className={`mb-2 text-[11px] sm:text-xs text-center max-w-xl ${
              isNight ? 'text-stone-400' : 'text-stone-500'
            }`}
          >
            {layoutNote}
          </p>
        )}

        <div
          className="flex items-start justify-center"
          style={{ gap: `${gapPx}px` }}
        >
          {pagesToShow.map((p) => (
            <SinglePageSheet
              key={`${edition}-${p}`}
              pageNumber={p}
              edition={edition}
              theme={theme}
              widthPx={effectiveWidth}
              activeAyah={activeAyah}
              highlightedKeys={highlightedKeys}
              clickAction={clickAction}
              isBookmarked={bookmarkedPages.has(p)}
              onAyahClick={onAyahClick}
              onToggleBookmark={onToggleBookmark}
              showRunningHeader
            />
          ))}
        </div>

        {/* Compact mobile prev/next footer inside flow */}
        <div className="flex sm:hidden items-center gap-4 mt-3 mb-1">
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-md border disabled:opacity-30 cursor-pointer ${
              isNight
                ? 'border-stone-800 bg-[#171b19] text-stone-200'
                : 'border-stone-300 bg-[#fcfaf4] text-stone-700'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Next
          </button>
          <span className={`text-xs tabular-nums ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
            {page} / {TOTAL_PAGES}
          </span>
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-md border disabled:opacity-30 cursor-pointer ${
              isNight
                ? 'border-stone-800 bg-[#171b19] text-stone-200'
                : 'border-stone-300 bg-[#fcfaf4] text-stone-700'
            }`}
          >
            Prev
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
};
