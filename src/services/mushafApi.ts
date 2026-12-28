import {
  MUSHAF_CDN_BASE,
  type AyahPolygon,
  type AyahTiming,
  type MushafEditionFolder,
  type MushafPageData,
} from '../types/mushaf';

const pageCache = new Map<string, MushafPageData>();
const pageInflight = new Map<string, Promise<MushafPageData>>();
const timingCache = new Map<string, AyahTiming[]>();
const timingInflight = new Map<string, Promise<AyahTiming[]>>();

const EDITION_TO_GH_DIR: Record<MushafEditionFolder, string> = {
  'warsh-kfqc': 'warsh',
  'qalon-kfqc': 'qalon',
  'hafs-kfqc': 'hafs',
};

export function padPageNumber(page: number): string {
  return String(Math.max(1, Math.min(604, Math.floor(page)))).padStart(3, '0');
}

export function getMushafMirrorUrls(edition: MushafEditionFolder, page: number): string[] {
  const padded = padPageNumber(page);
  const ghDir = EDITION_TO_GH_DIR[edition];
  return [
    // Primary: jsDelivr global CDN (ACAO: * and CORP: cross-origin)
    `https://cdn.jsdelivr.net/gh/quran-ws/quran-svg@main/mushafs/${ghDir}/kfqc/svg/${padded}.svg`,
    // Secondary: official Quran.ws Cloudflare mirror
    `${MUSHAF_CDN_BASE}/${edition}/${padded}.svg`,
    // Tertiary: GitHub raw fallback
    `https://raw.githubusercontent.com/quran-ws/quran-svg/main/mushafs/${ghDir}/kfqc/svg/${padded}.svg`,
  ];
}

export function getMushafSvgUrl(edition: MushafEditionFolder, page: number): string {
  return getMushafMirrorUrls(edition, page)[0];
}

function parseViewBoxDims(viewBox: string): { width: number; height: number; aspectRatio: number } {
  const parts = viewBox.trim().split(/[\s,]+/).map(Number);
  if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
    return { width: parts[2], height: parts[3], aspectRatio: parts[2] / parts[3] };
  }
  return { width: 345, height: 550, aspectRatio: 345 / 550 };
}

function extractPolygonsRegex(svgText: string): AyahPolygon[] {
  const polygons: AyahPolygon[] = [];
  const pathRegex = /<path[^>]*class="ayahPolygon"[^>]*>/gi;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = pathRegex.exec(svgText)) !== null) {
    const tag = match[0];
    const surah = Number(tag.match(/\bsurah="(\d+)"/)?.[1]);
    const ayah = Number(tag.match(/\bayah="(\d+)"/)?.[1]);
    const d = tag.match(/\bd="([^"]+)"/)?.[1] || '';
    const id = tag.match(/\bid="([^"]+)"/)?.[1] || `${surah}-${ayah}-${idx}`;
    if (Number.isFinite(surah) && Number.isFinite(ayah) && surah > 0 && ayah > 0 && d) {
      polygons.push({ id, surah, ayah, d });
    }
    idx += 1;
  }

  return polygons;
}

function sanitizeAndCreateBlobUrl(svgEl: SVGSVGElement, width: number, height: number): string {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;

  // Strip non-artwork / potentially unsafe tags
  clone.querySelectorAll('script, foreignObject, metadata, title, desc').forEach((el) => el.remove());

  // Strip inline event handlers and external hrefs
  const allEls = clone.querySelectorAll('*');
  allEls.forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on')) {
        el.removeAttribute(attr.name);
      } else if ((name === 'href' || name === 'xlink:href') && /^https?:/i.test(attr.value)) {
        el.removeAttribute(attr.name);
      }
    }
  });

  // Hide the built-in invisible ayahPolygon layer inside the rasterized <img>
  // (our interactive React SVG overlay renders them crisply with hover/highlight states)
  clone.querySelectorAll('path.ayahPolygon').forEach((el) => el.remove());

  // Guarantee explicit intrinsic dimensions so every browser renders SVG <img> reliably
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  if (!clone.getAttribute('xmlns')) {
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }

  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
  return URL.createObjectURL(blob);
}

/**
 * Fetches a Mushaf vector page across verified CORS-friendly CDN mirrors,
 * safely extracts its viewBox and ayah polygons, and produces a local Blob URL
 * so the page renders in a single download with zero second-request CORS failures.
 */
export async function fetchMushafPageData(
  edition: MushafEditionFolder,
  page: number
): Promise<MushafPageData> {
  const clamped = Math.max(1, Math.min(604, Math.floor(page)));
  const key = `${edition}:${clamped}`;
  const cached = pageCache.get(key);
  if (cached) return cached;

  const existing = pageInflight.get(key);
  if (existing) return existing;

  const mirrors = getMushafMirrorUrls(edition, clamped);

  const promise = (async (): Promise<MushafPageData> => {
    let svgText: string | null = null;
    let workingUrl = mirrors[0];
    let lastError = 'Network error';

    for (const url of mirrors) {
      try {
        const res = await fetch(url, { mode: 'cors' });
        if (!res.ok) {
          lastError = `HTTP ${res.status}`;
          continue;
        }
        const text = await res.text();
        if (text && text.includes('<svg')) {
          svgText = text;
          workingUrl = url;
          break;
        }
        lastError = 'Invalid SVG payload';
      } catch (err) {
        lastError = err instanceof Error ? err.message : 'Connection failed';
      }
    }

    if (!svgText) {
      throw new Error(`Unable to load page ${clamped} (${lastError}).`);
    }

    const fallbackUrl = workingUrl === mirrors[0] ? mirrors[1] : mirrors[0];
    let viewBox = '-6 0 345 550';
    let polygons: AyahPolygon[] = [];
    let blobUrl: string | null = null;

    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgEl = doc.querySelector('svg');
      const hasError = doc.querySelector('parsererror') !== null;

      if (svgEl && !hasError) {
        viewBox = svgEl.getAttribute('viewBox') || viewBox;
        const dims = parseViewBoxDims(viewBox);

        svgEl.querySelectorAll('path.ayahPolygon').forEach((node, idx) => {
          const surah = Number(node.getAttribute('surah'));
          const ayah = Number(node.getAttribute('ayah'));
          const d = node.getAttribute('d') || '';
          if (Number.isFinite(surah) && Number.isFinite(ayah) && surah > 0 && ayah > 0 && d) {
            polygons.push({
              id: node.getAttribute('id') || `${surah}-${ayah}-${idx}`,
              surah,
              ayah,
              d,
            });
          }
        });

        try {
          blobUrl = sanitizeAndCreateBlobUrl(svgEl as unknown as SVGSVGElement, dims.width, dims.height);
        } catch {
          blobUrl = null;
        }
      } else {
        viewBox = svgText.match(/viewBox="([^"]+)"/)?.[1] || viewBox;
        polygons = extractPolygonsRegex(svgText);
      }
    } catch {
      viewBox = svgText.match(/viewBox="([^"]+)"/)?.[1] || viewBox;
      polygons = extractPolygonsRegex(svgText);
    }

    const { aspectRatio } = parseViewBoxDims(viewBox);

    const data: MushafPageData = {
      page: clamped,
      edition,
      svgUrl: blobUrl || workingUrl,
      fallbackUrl: workingUrl === (blobUrl || workingUrl) ? fallbackUrl : workingUrl,
      viewBox,
      aspectRatio,
      polygons,
    };

    pageCache.set(key, data);
    return data;
  })().finally(() => {
    pageInflight.delete(key);
  });

  pageInflight.set(key, promise);
  return promise;
}

export function preloadAdjacentPages(edition: MushafEditionFolder, page: number): void {
  const targets = [page + 1, page - 1, page + 2].filter((p) => p >= 1 && p <= 604);
  for (const p of targets) {
    const key = `${edition}:${p}`;
    if (!pageCache.has(key) && !pageInflight.has(key)) {
      fetchMushafPageData(edition, p).catch(() => {
        // Ignore background preload errors silently
      });
    }
  }
}

export function getCachedPageData(
  edition: MushafEditionFolder,
  page: number
): MushafPageData | undefined {
  return pageCache.get(`${edition}:${page}`);
}

/**
 * Checks the current page and immediate neighbors to resolve which page contains
 * a given (surah, ayah) during continuous recitation auto-turn.
 */
export async function findNeighborPageForAyah(
  edition: MushafEditionFolder,
  surah: number,
  ayah: number,
  hintPage: number,
  maxPage: number
): Promise<number | null> {
  const candidates = [hintPage, hintPage + 1, hintPage - 1, hintPage + 2].filter(
    (p, idx, arr) => p >= 1 && p <= maxPage && arr.indexOf(p) === idx
  );
  for (const p of candidates) {
    try {
      const data = await fetchMushafPageData(edition, p);
      if (data.polygons.some((poly) => poly.surah === surah && poly.ayah === ayah)) {
        return p;
      }
    } catch {
      // Ignore transient errors during auto-turn lookup
    }
  }
  return null;
}

export async function fetchAyahTimings(
  reciterMoshafId: number,
  surahId: number
): Promise<AyahTiming[]> {
  const key = `${reciterMoshafId}:${surahId}`;
  const cached = timingCache.get(key);
  if (cached) return cached;

  const existing = timingInflight.get(key);
  if (existing) return existing;

  const url = `https://www.mp3quran.net/api/v3/ayat_timing?surah=${surahId}&read=${reciterMoshafId}`;

  const promise = (async (): Promise<AyahTiming[]> => {
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const raw = await res.json();
      if (!Array.isArray(raw)) return [];

      const cleaned: AyahTiming[] = raw
        .map((item) => ({
          ayah: Number(item?.ayah),
          start_time: Number(item?.start_time),
          end_time: Number(item?.end_time),
        }))
        .filter(
          (item) =>
            Number.isFinite(item.ayah) &&
            Number.isFinite(item.start_time) &&
            Number.isFinite(item.end_time) &&
            item.end_time > item.start_time
        )
        .sort((a, b) => a.start_time - b.start_time);

      timingCache.set(key, cleaned);
      return cleaned;
    } catch {
      return [];
    }
  })().finally(() => {
    timingInflight.delete(key);
  });

  timingInflight.set(key, promise);
  return promise;
}
