import React from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Loader2,
  AlertCircle,
  BookOpenCheck,
} from 'lucide-react';
import { getSurahById } from '../data/surahs';
import type {
  Reciter,
  RepeatMode,
  RiwayaConfig,
  ThemeMode,
} from '../types/mushaf';

interface AudioDockProps {
  theme: ThemeMode;
  riwayaConfig: RiwayaConfig;
  selectedReciter: Reciter;
  audioSurahId: number;
  activeAyahNumber: number | null;
  isPlaying: boolean;
  isLoading: boolean;
  audioError: string | null;
  currentTime: number;
  duration: number;
  volume: number;
  playbackRate: number;
  repeatMode: RepeatMode;
  autoTurn: boolean;
  hasTimings: boolean;
  onReciterChange: (reciterId: number) => void;
  onTogglePlay: () => void;
  onPrevSurah: () => void;
  onNextSurah: () => void;
  onSeek: (timeSec: number) => void;
  onVolumeChange: (vol: number) => void;
  onPlaybackRateChange: (rate: number) => void;
  onCycleRepeat: () => void;
  onAutoTurnToggle: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export const AudioDock: React.FC<AudioDockProps> = ({
  theme,
  riwayaConfig,
  selectedReciter,
  audioSurahId,
  activeAyahNumber,
  isPlaying,
  isLoading,
  audioError,
  currentTime,
  duration,
  volume,
  playbackRate,
  repeatMode,
  autoTurn,
  hasTimings,
  onReciterChange,
  onTogglePlay,
  onPrevSurah,
  onNextSurah,
  onSeek,
  onVolumeChange,
  onPlaybackRateChange,
  onCycleRepeat,
  onAutoTurnToggle,
}) => {
  const isNight = theme === 'night';
  const surah = getSurahById(audioSurahId);
  const progressMax = duration > 0 ? duration : 1;

  const repeatLabel =
    repeatMode === 'off'
      ? 'Repeat off'
      : repeatMode === 'ayah'
        ? 'Repeat ayah'
        : repeatMode === 'page'
          ? 'Repeat page'
          : 'Repeat surah';

  return (
    <footer
      aria-label="Audio recitation player"
      className={`shrink-0 border-t z-30 transition-colors duration-200 ${
        isNight
          ? 'bg-[#121614] border-stone-800 text-stone-100'
          : 'bg-[#fbf9f5] border-stone-200/90 text-stone-900'
      }`}
    >
      {/* Slim top scrubber line */}
      <div className="relative w-full h-1.5 group">
        <div
          className={`absolute inset-x-0 top-0 h-1 transition-all ${
            isNight ? 'bg-stone-800' : 'bg-stone-200'
          }`}
        />
        <div
          className={`absolute left-0 top-0 h-1 transition-all duration-100 ${
            isNight ? 'bg-emerald-500' : 'bg-[#14532d]'
          }`}
          style={{ width: `${Math.min(100, (currentTime / progressMax) * 100)}%` }}
        />
        <input
          type="range"
          min={0}
          max={progressMax}
          step={0.1}
          value={Math.min(currentTime, progressMax)}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Seek audio position"
          className="absolute inset-x-0 -top-1.5 w-full h-4 opacity-0 cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-5 py-2 min-h-[54px]">
        {/* Left: Surah & live verse status + Reciter picker */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="min-w-0 hidden md:block">
            <div className="flex items-center gap-2 text-xs font-semibold truncate">
              <span className="truncate">{surah.nameEn}</span>
              <span className={`font-arabic text-sm font-normal ${isNight ? 'text-stone-300' : 'text-stone-700'}`}>
                {surah.nameAr}
              </span>
              {activeAyahNumber !== null && activeAyahNumber > 0 && hasTimings && (
                <span className={`tabular-nums font-normal ${isNight ? 'text-emerald-400' : 'text-[#14532d]'}`}>
                  · {surah.id}:{activeAyahNumber}
                </span>
              )}
            </div>
            <div className={`flex items-center gap-1.5 text-[11px] truncate ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
              <span className="truncate">{riwayaConfig.shortLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          </div>

          <select
            aria-label={`Select reciter for ${riwayaConfig.shortLabel}`}
            value={selectedReciter.id}
            onChange={(e) => onReciterChange(Number(e.target.value))}
            className={`h-8 sm:h-9 px-2.5 text-xs rounded-md border min-w-0 max-w-[160px] sm:max-w-[230px] truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 ${
              isNight
                ? 'bg-[#171b19] border-stone-700 text-stone-100 focus-visible:outline-emerald-500'
                : 'bg-white border-stone-300 text-stone-800 focus-visible:outline-[#14532d]'
            }`}
          >
            {riwayaConfig.reciters.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nameEn}{r.style && r.style !== 'Murattal' ? ` (${r.style})` : ''}
              </option>
            ))}
          </select>

          {audioError && (
            <span
              className="hidden lg:inline-flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 truncate max-w-[220px]"
              title={audioError}
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{audioError}</span>
            </span>
          )}
        </div>

        {/* Center: Core playback controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrevSurah}
            disabled={audioSurahId <= 1}
            aria-label="Previous surah"
            title="Previous surah"
            className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-md transition-colors cursor-pointer disabled:opacity-30 ${
              isNight ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-700 hover:bg-stone-200/70'
            }`}
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause recitation' : 'Play recitation'}
            title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer ${
              isNight
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'bg-[#14532d] text-white hover:bg-[#166534]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onNextSurah}
            disabled={audioSurahId >= 114}
            aria-label="Next surah"
            title="Next surah"
            className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-md transition-colors cursor-pointer disabled:opacity-30 ${
              isNight ? 'text-stone-300 hover:bg-stone-800' : 'text-stone-700 hover:bg-stone-200/70'
            }`}
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Repeat, Auto-turn, Speed, Volume */}
        <div className="flex items-center justify-end gap-1 sm:gap-2 flex-1 min-w-0">
          {/* Mobile compact time */}
          <span className={`md:hidden text-[11px] tabular-nums whitespace-nowrap ${isNight ? 'text-stone-400' : 'text-stone-500'}`}>
            {formatTime(currentTime)}
          </span>

          <button
            type="button"
            onClick={onCycleRepeat}
            title={repeatLabel}
            aria-label={repeatLabel}
            className={`hidden sm:inline-flex items-center gap-1 h-8 px-2 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              repeatMode !== 'off'
                ? isNight
                  ? 'bg-emerald-950/70 text-emerald-300'
                  : 'bg-emerald-50 text-[#14532d]'
                : isNight
                  ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
                  : 'text-stone-600 hover:bg-stone-200/70'
            }`}
          >
            {repeatMode === 'ayah' ? (
              <Repeat1 className="w-3.5 h-3.5" />
            ) : (
              <Repeat className="w-3.5 h-3.5" />
            )}
            <span className="hidden xl:inline capitalize">
              {repeatMode === 'off' ? 'Repeat' : repeatMode}
            </span>
          </button>

          <button
            type="button"
            onClick={onAutoTurnToggle}
            title={autoTurn ? 'Auto-turn page: On' : 'Auto-turn page: Off'}
            aria-label={autoTurn ? 'Disable auto-turn pages' : 'Enable auto-turn pages'}
            className={`hidden lg:inline-flex items-center gap-1 h-8 px-2 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              autoTurn
                ? isNight
                  ? 'bg-emerald-950/70 text-emerald-300'
                  : 'bg-emerald-50 text-[#14532d]'
                : isNight
                  ? 'text-stone-400 hover:bg-stone-800 hover:text-stone-100'
                  : 'text-stone-600 hover:bg-stone-200/70'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Sync</span>
          </button>

          <select
            aria-label="Playback speed"
            value={playbackRate}
            onChange={(e) => onPlaybackRateChange(Number(e.target.value))}
            className={`hidden sm:block h-8 px-1.5 text-xs tabular-nums rounded-md border cursor-pointer ${
              isNight
                ? 'bg-[#171b19] border-stone-700 text-stone-200'
                : 'bg-white border-stone-300 text-stone-700'
            }`}
          >
            {SPEED_OPTIONS.map((rate) => (
              <option key={rate} value={rate}>
                {rate}×
              </option>
            ))}
          </select>

          <div className="hidden xl:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onVolumeChange(volume > 0 ? 0 : 1)}
              aria-label={volume > 0 ? 'Mute audio' : 'Unmute audio'}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-md cursor-pointer ${
                isNight ? 'text-stone-400 hover:text-white' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Volume"
              className="w-16 accent-[#14532d] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
