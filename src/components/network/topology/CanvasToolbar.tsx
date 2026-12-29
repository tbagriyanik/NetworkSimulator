'use client';

import React from 'react';
import { TooltipWrapper } from '@/components/ui/TooltipWrapper';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { ShortcutBadge } from '@/components/ui/ShortcutBadge';
import { AlertCircle, Map, Grid, Keyboard, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUiPreferences } from '@/hooks/useUiPreferences';

interface CanvasToolbarProps {
  zoom: number;
  setZoom: React.Dispatch<React.SetStateAction<number>>;
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  resetView: () => void;
  zoomToFit: () => void;
  handleZoomMouseDown: (e: React.MouseEvent) => void;
  handleZoomWheel: (e: React.WheelEvent) => void;
  isDraggingZoom: boolean;
  isDark: boolean;
  t: Record<string, string>;
  MIN_ZOOM: number;
  MAX_ZOOM: number;
  onToggleLogPanel: () => void;
  logCount: number;
  onToggleMinimap?: () => void;
  isMinimapOpen?: boolean;
  snapToGrid?: boolean;
  onToggleSnapToGrid?: () => void;
  onOpenShortcutsModal?: () => void;
}

export function CanvasToolbar({
  zoom,
  setZoom,
  setPan,
  canvasRef,
  resetView,
  zoomToFit,
  handleZoomMouseDown,
  handleZoomWheel,
  isDraggingZoom,
  isDark,
  t,
  MIN_ZOOM,
  MAX_ZOOM,
  onToggleLogPanel,
  logCount,
  onToggleMinimap,
  isMinimapOpen = false,
  snapToGrid = false,
  onToggleSnapToGrid,
  onOpenShortcutsModal,
}: CanvasToolbarProps) {
  const { language } = useLanguage();
  const { preferences } = useUiPreferences();
  return (
    <div
      className={`fixed ${preferences.showFooter ? 'bottom-[calc(64px+env(safe-area-inset-bottom))]' : 'bottom-[calc(14px+env(safe-area-inset-bottom))]'} right-[12px] max-w-[calc(100vw-24px)] items-center gap-1 px-2 py-1 rounded-xl border ${isDark ? 'bg-secondary-800/90 border-secondary-700/50 shadow-lg' : 'bg-white/95 border-secondary-200/60 shadow-md'
        } flex z-40 transition-all duration-200 overflow-x-auto whitespace-nowrap custom-scrollbar`}
    >
      <TooltipWrapper
        title={
          <div className="flex items-center gap-2">
            <span>{t.zoomOut}</span>
            <ShortcutBadge shortcut="-" variant="primary" />
          </div>
        }
      >
        <button
          aria-label={t.zoomOut}
          onClick={() =>
            setZoom((z) => {
              const newZoom = Math.max(MIN_ZOOM, z - 0.25);
              if (!canvasRef.current) return newZoom;
              const rect = canvasRef.current.getBoundingClientRect();
              const cursorX = rect.width / 2;
              const cursorY = rect.height / 2;
              setPan((prevPan) => ({
                x: cursorX - (cursorX - prevPan.x) * (newZoom / z),
                y: cursorY - (cursorY - prevPan.y) * (newZoom / z),
              }));
              return newZoom;
            })
          }
          className={`w-9 h-9 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center rounded text-lg font-bold ${isDark ? 'hover:bg-secondary-700 text-secondary-300' : 'hover:bg-secondary-100 text-secondary-600'
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`}
        >
          −
        </button>
      </TooltipWrapper>

      <button
        type="button"
        onClick={resetView}
        onMouseDown={handleZoomMouseDown}
        onWheel={handleZoomWheel}
        className={`text-xs font-mono w-12 text-center cursor-pointer select-none rounded transition-colors ${isDraggingZoom
          ? 'text-primary-400'
          : isDark
            ? 'text-secondary-300 hover:bg-secondary-700'
            : 'text-secondary-600 hover:bg-secondary-100'
          } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`}
        aria-label={language === 'tr' ? 'Yakınlaştırma yüzdesi; sıfırlamak için tıklayın' : 'Zoom percentage; click to reset'}
        title={t.dragToZoomOrScroll}
      >
        {Math.round(zoom * 100)}%
      </button>

      <TooltipWrapper
        title={
          <div className="flex items-center gap-2">
            <span>{t.zoomIn}</span>
            <ShortcutBadge shortcut="+" variant="primary" />
          </div>
        }
      >
        <button
          aria-label={t.zoomIn}
          onClick={() =>
            setZoom((z) => {
              const newZoom = Math.min(MAX_ZOOM, z + 0.25);
              if (!canvasRef.current) return newZoom;
              const rect = canvasRef.current.getBoundingClientRect();
              const cursorX = rect.width / 2;
              const cursorY = rect.height / 2;
              setPan((prevPan) => ({
                x: cursorX - (cursorX - prevPan.x) * (newZoom / z),
                y: cursorY - (cursorY - prevPan.y) * (newZoom / z),
              }));
              return newZoom;
            })
          }
          className={`w-9 h-9 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center rounded text-lg font-bold ${isDark ? 'hover:bg-secondary-700 text-secondary-300' : 'hover:bg-secondary-100 text-secondary-600'
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`}
        >
          +
        </button>
      </TooltipWrapper>

      <div className={`w-px h-5 ${isDark ? 'bg-secondary-600' : 'bg-secondary-300'} mx-1`} />

      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={resetView}
            aria-label={t.reset}
            className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded ui-hover-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 transition-colors ${isDark ? 'text-secondary-300 hover:text-secondary-100 hover:bg-secondary-700' : 'text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100'
              }`}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>{t.reset}</span>
          </button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          <span>{t.reset}</span>
          <ShortcutBadge shortcut="Alt+R" variant="primary" />
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <button
            aria-label={language === 'tr' ? 'Tümünü Ekrana Sığdır' : 'Zoom to Fit'}
            onClick={zoomToFit}
            className={`w-8 h-8 flex items-center justify-center rounded transition-colors ${isDark ? 'hover:bg-secondary-700 text-secondary-300' : 'hover:bg-secondary-100 text-secondary-600'
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          <span>{language === 'tr' ? 'Tümünü Ekrana Sığdır' : 'Zoom to Fit'}</span>
          <ShortcutBadge shortcut="Alt+F" variant="primary" />
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <button
            aria-label={language === 'tr' ? 'Izgaraya Hizala (Snap to Grid)' : 'Snap to Grid'}
            onClick={onToggleSnapToGrid}
            className={`w-8 h-8 flex items-center justify-center rounded transition-colors ${snapToGrid
              ? 'bg-primary-500 text-white'
              : isDark
                ? 'hover:bg-secondary-700 text-secondary-300'
                : 'hover:bg-secondary-100 text-secondary-600'
              }`}
          >
            <Grid className="w-4 h-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          <span>{language === 'tr' ? `Izgaraya Hizala: ${snapToGrid ? 'Açık' : 'Kapalı'}` : `Snap to Grid: ${snapToGrid ? 'On' : 'Off'}`}</span>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <button
            aria-label={language === 'tr' ? 'Kısayollar Kılavuzu' : 'Shortcuts Guide'}
            onClick={onOpenShortcutsModal}
            className={`hidden sm:flex w-8 h-8 items-center justify-center rounded transition-colors ${isDark ? 'hover:bg-secondary-700 text-secondary-300' : 'hover:bg-secondary-100 text-secondary-600'}`}
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          <span>{language === 'tr' ? 'Kısayollar Kılavuzu' : 'Shortcuts Guide'}</span>
          <ShortcutBadge shortcut="Shift+?" variant="primary" />
        </TooltipContent>
      </Tooltip>

      {preferences.showMinimap && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              aria-label={language === 'tr' ? 'Mini Haritayı Aç/Kapat' : 'Toggle Mini-map'}
              onClick={onToggleMinimap}
              className={`w-8 h-8 flex items-center justify-center rounded transition-colors ${isMinimapOpen
                ? 'bg-primary-500 text-white'
                : isDark
                  ? 'hover:bg-secondary-700 text-secondary-300'
                  : 'hover:bg-secondary-100 text-secondary-600'
                }`}
            >
              <Map className="w-4 h-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent className="flex items-center gap-2">
            <span>{language === 'tr' ? 'Mini Haritayı Aç/Kapat' : 'Toggle Mini-map'}</span>
            <ShortcutBadge shortcut="Alt+M" variant="primary" />
          </TooltipContent>
        </Tooltip>
      )}

      {preferences.showEventLogs && (
        <>
          <div className={`w-px h-5 ${isDark ? 'bg-secondary-600' : 'bg-secondary-300'} mx-1`} />
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                aria-label={language === 'tr' ? 'Ağ Olay Günlüğü' : 'Network Event Log'}
                onClick={onToggleLogPanel}
                className={`relative px-2 py-1 flex items-center justify-center rounded ui-hover-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${isDark ? 'text-secondary-300 hover:text-secondary-100' : 'text-secondary-600 hover:text-secondary-900'
                  }`}
              >
                <AlertCircle className="w-4 h-4" />
                {logCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white dark:border-slate-900 shadow-sm min-w-[16px] flex items-center justify-center">
                    {logCount > 99 ? '99+' : logCount}
                  </span>
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent className="flex items-center gap-2">
              <span>{language === 'tr' ? 'Ağ Olay Günlüğü' : 'Network Event Log'}</span>
              <ShortcutBadge shortcut="Alt+L" variant="primary" />
            </TooltipContent>
          </Tooltip>
        </>
      )}

    </div>
  );
}
