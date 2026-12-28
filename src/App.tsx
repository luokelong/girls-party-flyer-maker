import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CassetteTape,
  Disc3,
  Download,
  Loader2,
  Lock,
  Martini,
  Mic,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  FlyerCanvas,
  ILLUSTRATION_OPTIONS,
  THEME_OPTIONS,
} from './components/FlyerCanvas';
import type {
  HostContext,
  HostTier,
  IllustrationId,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  tagline: string;
  headline: string;
  activities: string;
  eventDate: string;
  entryTime: string;
  venueName: string;
  addressContact: string;
  illustrationId: IllustrationId;
  showFrameBow: boolean;
  showAccents: boolean;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'girls-party-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_FORM_STATE: FlyerFormState = {
  tagline: 'Best Event This Year',
  headline: 'GIRLS PARTY',
  activities: 'Music, Games & Drinks!',
  eventDate: 'OCTOBER 15, 2026',
  entryTime: 'Free Entry / at 8:00 PM',
  venueName: 'Cafe Location',
  addressContact: '123 Anywhere St., Any City | +1 (555) 234-5678',
  illustrationId: 'cassette',
  showFrameBow: true,
  showAccents: true,
  paperSize: 'letter',
  themeId: 'blush-burgundy',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_ILLUSTRATION_IDS = new Set<IllustrationId>(
  ILLUSTRATION_OPTIONS.map((option) => option.id)
);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const tagline =
    typeof raw.tagline === 'string' ? raw.tagline.slice(0, 48) : defaults.tagline;
  const headline =
    typeof raw.headline === 'string' ? raw.headline.slice(0, 24) : defaults.headline;
  const activities =
    typeof raw.activities === 'string'
      ? raw.activities.slice(0, 52)
      : defaults.activities;
  const eventDate =
    typeof raw.eventDate === 'string'
      ? raw.eventDate.slice(0, 32)
      : defaults.eventDate;
  const entryTime =
    typeof raw.entryTime === 'string'
      ? raw.entryTime.slice(0, 48)
      : defaults.entryTime;
  const venueName =
    typeof raw.venueName === 'string'
      ? raw.venueName.slice(0, 42)
      : defaults.venueName;
  const addressContact =
    typeof raw.addressContact === 'string'
      ? raw.addressContact.slice(0, 80)
      : defaults.addressContact;
  const illustrationId: IllustrationId =
    typeof raw.illustrationId === 'string' &&
    VALID_ILLUSTRATION_IDS.has(raw.illustrationId as IllustrationId)
      ? (raw.illustrationId as IllustrationId)
      : defaults.illustrationId;
  const showFrameBow =
    typeof raw.showFrameBow === 'boolean'
      ? raw.showFrameBow
      : defaults.showFrameBow;
  const showAccents =
    typeof raw.showAccents === 'boolean' ? raw.showAccents : defaults.showAccents;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    tagline,
    headline,
    activities,
    eventDate,
    entryTime,
    venueName,
    addressContact,
    illustrationId,
    showFrameBow,
    showAccents,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawHeadline: string): string {
  const slug = rawHeadline
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

function renderIllustrationIcon(id: IllustrationId) {
  const className = 'w-4 h-4 shrink-0';
  switch (id) {
    case 'cassette':
      return <CassetteTape className={className} aria-hidden="true" />;
    case 'disco':
      return <Disc3 className={className} aria-hidden="true" />;
    case 'cocktails':
      return <Martini className={className} aria-hidden="true" />;
    case 'microphone':
      return <Mic className={className} aria-hidden="true" />;
  }
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    tagline,
    headline,
    activities,
    eventDate,
    entryTime,
    venueName,
    addressContact,
    illustrationId,
    showFrameBow,
    showAccents,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default party details, Retro Cassette art, and US Letter size.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headline);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const inputClass =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const controls = (
    <>
      {/* 1. Flyer Details */}
      <section aria-labelledby="section-details" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-details" className="text-xs font-semibold text-slate-900">
            1. Flyer Details
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-tagline" className="text-xs font-medium text-slate-700">
              Top Tagline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {tagline.length}/48
            </span>
          </div>
          <input
            id="flyer-tagline"
            type="text"
            value={tagline}
            maxLength={48}
            onChange={(e) => updateFormField('tagline', e.target.value)}
            placeholder="Best Event This Year"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-headline" className="text-xs font-medium text-slate-700">
              Main Headline (Arched)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {headline.length}/24
            </span>
          </div>
          <input
            id="flyer-headline"
            type="text"
            value={headline}
            maxLength={24}
            onChange={(e) => updateFormField('headline', e.target.value)}
            placeholder="GIRLS PARTY"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-activities" className="text-xs font-medium text-slate-700">
              Activities Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {activities.length}/52
            </span>
          </div>
          <input
            id="flyer-activities"
            type="text"
            value={activities}
            maxLength={52}
            onChange={(e) => updateFormField('activities', e.target.value)}
            placeholder="Music, Games & Drinks!"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-date" className="text-xs font-medium text-slate-700">
                Event Date
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {eventDate.length}/32
              </span>
            </div>
            <input
              id="flyer-date"
              type="text"
              value={eventDate}
              maxLength={32}
              onChange={(e) => updateFormField('eventDate', e.target.value)}
              placeholder="OCTOBER 15, 2026"
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-entry" className="text-xs font-medium text-slate-700">
                Entry &amp; Time
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {entryTime.length}/48
              </span>
            </div>
            <input
              id="flyer-entry"
              type="text"
              value={entryTime}
              maxLength={48}
              onChange={(e) => updateFormField('entryTime', e.target.value)}
              placeholder="Free Entry / at 8:00 PM"
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-venue" className="text-xs font-medium text-slate-700">
              Venue Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {venueName.length}/42
            </span>
          </div>
          <input
            id="flyer-venue"
            type="text"
            value={venueName}
            maxLength={42}
            onChange={(e) => updateFormField('venueName', e.target.value)}
            placeholder="Cafe Location"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-address" className="text-xs font-medium text-slate-700">
              Address &amp; Contact
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {addressContact.length}/80
            </span>
          </div>
          <input
            id="flyer-address"
            type="text"
            value={addressContact}
            maxLength={80}
            onChange={(e) => updateFormField('addressContact', e.target.value)}
            placeholder="123 Anywhere St., Any City | +1 (555) 234-5678"
            className={inputClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Illustration & Accents */}
      <section aria-labelledby="section-illustration" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-illustration" className="text-xs font-semibold text-slate-900">
            2. Illustration &amp; Accents
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Hand-drawn vector
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Centerpiece illustration"
          className="grid grid-cols-2 gap-2"
        >
          {ILLUSTRATION_OPTIONS.map((item) => {
            const isSelected = illustrationId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('illustrationId', item.id)}
                className={`p-2.5 rounded-xl border-2 text-left transition-colors flex items-start gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {renderIllustrationIcon(item.id)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-slate-900 leading-tight truncate">
                    {item.name}
                  </span>
                  <span className="block mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {item.caption}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2 pt-0.5">
          <button
            type="button"
            role="switch"
            aria-checked={showFrameBow}
            onClick={() => updateFormField('showFrameBow', !showFrameBow)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <span className="min-w-0">
              <span className="block text-xs font-medium text-slate-900">
                Wavy Frame &amp; Ribbon Bow
              </span>
              <span className="block text-[11px] text-slate-500">
                Organic perimeter ribbon with knotted bow
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                showFrameBow ? 'bg-slate-900 justify-end' : 'bg-slate-200 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={showAccents}
            onClick={() => updateFormField('showAccents', !showAccents)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <span className="min-w-0">
              <span className="block text-xs font-medium text-slate-900">
                Scattered Hearts &amp; Notes
              </span>
              <span className="block text-[11px] text-slate-500">
                Floating heart icons and hand-drawn music notes
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                showAccents ? 'bg-slate-900 justify-end' : 'bg-slate-200 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
            </span>
          </button>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            3. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 32–80 lb (120–220 gsm) matte cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          the wavy ribbon border and typography stay centered and crisp.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Choose Matte or Cream Stock
          </strong>
          Use matte cardstock for Pro color themes, or print the free Ink Saver line art onto
          pastel pink or cream paper for a low-ink boutique poster look.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Edge-Safe 36 pt Margins
          </strong>
          Every illustration, heart, and ribbon curve stays within a 0.5 in (12.7 mm) safe zone so
          standard home and copy-shop printers never clip the frame.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Girls Party Flyer Maker"
      toolSubtitle="Customize headlines, event details, illustrations & color themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <FlyerCanvas
          tagline={tagline}
          headline={headline}
          activities={activities}
          eventDate={eventDate}
          entryTime={entryTime}
          venueName={venueName}
          addressContact={addressContact}
          illustrationId={illustrationId}
          showFrameBow={showFrameBow}
          showAccents={showAccents}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
