import React from 'react';
import type {
  HostTier,
  IllustrationId,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp monochrome line art for low-ink home printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#E4E4E7]', 'bg-[#18181B]'],
  },
  {
    id: 'blush-burgundy',
    name: 'Blush & Burgundy',
    description: 'Warm cream sheet with blush ribbon & wine-burgundy ink',
    isPro: true,
    swatchClasses: ['bg-[#F7F3EC]', 'bg-[#F6B5CB]', 'bg-[#7A162E]'],
  },
  {
    id: 'lavender-disco',
    name: 'Lavender Disco',
    description: 'Soft lilac cream with pastel violet ribbon & plum ink',
    isPro: true,
    swatchClasses: ['bg-[#F7F4FB]', 'bg-[#CDB4EE]', 'bg-[#462066]'],
  },
  {
    id: 'retro-peach',
    name: 'Retro Peach',
    description: 'Warm ivory paper with apricot ribbon & berry-espresso ink',
    isPro: true,
    swatchClasses: ['bg-[#FCF6EE]', 'bg-[#F7B894]', 'bg-[#7B2D26]'],
  },
];

export interface IllustrationOption {
  id: IllustrationId;
  name: string;
  caption: string;
}

export const ILLUSTRATION_OPTIONS: IllustrationOption[] = [
  {
    id: 'cassette',
    name: 'Retro Cassette',
    caption: 'Mixtape with heart ribbon',
  },
  {
    id: 'disco',
    name: 'Disco Ball',
    caption: 'Mirror ball & sparkles',
  },
  {
    id: 'cocktails',
    name: 'Party Cocktails',
    caption: 'Clinking coupe glasses',
  },
  {
    id: 'microphone',
    name: 'Karaoke Mic',
    caption: 'Stage mic & heart cord',
  },
];

interface FlyerVectorPalette {
  pageFill: string;
  frameStroke: string;
  frameStrokeWidth: number;
  bowFill: string;
  bowStroke: string;
  bowStrokeWidth: number;
  artFill: string;
  artInnerFill: string;
  artAccentFill: string;
  inkColor: string;
  mutedInk: string;
  accentLightFill: string;
  accentLightStroke: string;
  accentLightStrokeWidth: number;
  displayFont: string;
  scriptSerifFont: string;
  footerFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: '#18181B',
    frameStrokeWidth: 2.8,
    bowFill: '#F4F4F5',
    bowStroke: '#18181B',
    bowStrokeWidth: 2,
    artFill: '#F4F4F5',
    artInnerFill: '#FFFFFF',
    artAccentFill: '#E4E4E7',
    inkColor: '#18181B',
    mutedInk: '#3F3F46',
    accentLightFill: '#F4F4F5',
    accentLightStroke: '#18181B',
    accentLightStrokeWidth: 1.25,
    displayFont: '"Times", Georgia, serif',
    scriptSerifFont: '"Times", Georgia, serif',
    footerFont: '"Helvetica", Arial, sans-serif',
  },
  'blush-burgundy': {
    pageFill: '#F7F3EC',
    frameStroke: '#F6B5CB',
    frameStrokeWidth: 9.5,
    bowFill: '#F6B5CB',
    bowStroke: '#7A162E',
    bowStrokeWidth: 1.35,
    artFill: '#F6B5CB',
    artInnerFill: '#FBD2E0',
    artAccentFill: '#EE95B4',
    inkColor: '#7A162E',
    mutedInk: '#6E2637',
    accentLightFill: '#F6B5CB',
    accentLightStroke: 'none',
    accentLightStrokeWidth: 0,
    displayFont: '"Times", Georgia, serif',
    scriptSerifFont: '"Times", Georgia, serif',
    footerFont: '"Helvetica", Arial, sans-serif',
  },
  'lavender-disco': {
    pageFill: '#F7F4FB',
    frameStroke: '#CDB4EE',
    frameStrokeWidth: 9.5,
    bowFill: '#CDB4EE',
    bowStroke: '#462066',
    bowStrokeWidth: 1.35,
    artFill: '#D4BEF2',
    artInnerFill: '#EAE0FA',
    artAccentFill: '#B695E3',
    inkColor: '#462066',
    mutedInk: '#593678',
    accentLightFill: '#CDB4EE',
    accentLightStroke: 'none',
    accentLightStrokeWidth: 0,
    displayFont: '"Times", Georgia, serif',
    scriptSerifFont: '"Times", Georgia, serif',
    footerFont: '"Helvetica", Arial, sans-serif',
  },
  'retro-peach': {
    pageFill: '#FCF6EE',
    frameStroke: '#F7B894',
    frameStrokeWidth: 9.5,
    bowFill: '#F7B894',
    bowStroke: '#7B2D26',
    bowStrokeWidth: 1.35,
    artFill: '#F7B894',
    artInnerFill: '#FCE0CC',
    artAccentFill: '#EB986E',
    inkColor: '#7B2D26',
    mutedInk: '#703D37',
    accentLightFill: '#F7B894',
    accentLightStroke: 'none',
    accentLightStrokeWidth: 0,
    displayFont: '"Times", Georgia, serif',
    scriptSerifFont: '"Times", Georgia, serif',
    footerFont: '"Helvetica", Arial, sans-serif',
  },
};

export interface FlyerCanvasProps {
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
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function getCharAdvanceWeight(ch: string): number {
  if (ch === ' ') return 0.56;
  if ('Iil1!|.,:;'.includes(ch)) return 0.48;
  if ('MW@#%'.includes(ch)) return 1.24;
  if ('JFTL7?'.includes(ch)) return 0.84;
  if ('OQCGDU'.includes(ch)) return 1.04;
  return 0.94;
}

function buildOrganicWavyFramePath(
  xL: number,
  yT: number,
  xR: number,
  yB: number
): string {
  const w = xR - xL;
  const h = yB - yT;
  const px = (t: number) => (xL + w * t).toFixed(1);
  const py = (t: number) => (yT + h * t).toFixed(1);

  return [
    // Start just right of the top bow knot
    `M ${px(0.55)} ${py(0.014)}`,
    // Top-right organic waves toward upper-right corner
    `C ${px(0.62)} ${py(-0.012)}, ${px(0.67)} ${py(0.036)}, ${px(0.74)} ${py(0.012)}`,
    `C ${px(0.81)} ${py(-0.014)}, ${px(0.87)} ${py(0.034)}, ${px(0.955)} ${py(0.016)}`,
    `C ${px(1.005)} ${py(0.006)}, ${px(1.018)} ${py(0.048)}, ${px(0.994)} ${py(0.095)}`,
    // Right side flowing waves down to bottom-right
    `C ${px(0.972)} ${py(0.145)}, ${px(0.966)} ${py(0.19)}, ${px(0.996)} ${py(0.245)}`,
    `C ${px(1.022)} ${py(0.295)}, ${px(0.974)} ${py(0.35)}, ${px(0.97)} ${py(0.405)}`,
    `C ${px(0.966)} ${py(0.46)}, ${px(1.018)} ${py(0.515)}, ${px(0.996)} ${py(0.57)}`,
    `C ${px(0.974)} ${py(0.625)}, ${px(0.968)} ${py(0.68)}, ${px(1.0)} ${py(0.735)}`,
    `C ${px(1.024)} ${py(0.785)}, ${px(0.976)} ${py(0.845)}, ${px(0.992)} ${py(0.905)}`,
    `C ${px(1.006)} ${py(0.958)}, ${px(0.986)} ${py(0.998)}, ${px(0.928)} ${py(0.992)}`,
    // Bottom edge organic waves right-to-left
    `C ${px(0.86)} ${py(0.986)}, ${px(0.805)} ${py(1.016)}, ${px(0.735)} ${py(0.994)}`,
    `C ${px(0.665)} ${py(0.972)}, ${px(0.59)} ${py(1.016)}, ${px(0.51)} ${py(0.994)}`,
    `C ${px(0.435)} ${py(0.974)}, ${px(0.365)} ${py(1.014)}, ${px(0.285)} ${py(0.994)}`,
    `C ${px(0.21)} ${py(0.974)}, ${px(0.135)} ${py(1.012)}, ${px(0.062)} ${py(0.992)}`,
    `C ${px(0.008)} ${py(0.978)}, ${px(-0.01)} ${py(0.94)}, ${px(0.012)} ${py(0.892)}`,
    // Left side flowing waves up to upper-left corner
    `C ${px(0.036)} ${py(0.838)}, ${px(0.022)} ${py(0.785)}, ${px(-0.004)} ${py(0.732)}`,
    `C ${px(-0.024)} ${py(0.68)}, ${px(0.028)} ${py(0.625)}, ${px(0.026)} ${py(0.568)}`,
    `C ${px(0.024)} ${py(0.51)}, ${px(-0.022)} ${py(0.455)}, ${px(0.004)} ${py(0.402)}`,
    `C ${px(0.032)} ${py(0.345)}, ${px(0.022)} ${py(0.292)}, ${px(-0.006)} ${py(0.24)}`,
    `C ${px(-0.028)} ${py(0.19)}, ${px(0.028)} ${py(0.135)}, ${px(0.012)} ${py(0.082)}`,
    `C ${px(-0.006)} ${py(0.032)}, ${px(0.025)} ${py(-0.006)}, ${px(0.082)} ${py(0.012)}`,
    // Top-left organic waves back to left side of bow knot
    `C ${px(0.155)} ${py(0.036)}, ${px(0.215)} ${py(-0.014)}, ${px(0.29)} ${py(0.014)}`,
    `C ${px(0.355)} ${py(0.038)}, ${px(0.4)} ${py(-0.01)}, ${px(0.45)} ${py(0.014)}`,
  ].join(' ');
}

function renderHeart(
  key: string,
  x: number,
  y: number,
  scale: number,
  rotate: number,
  fill: string,
  stroke = 'none',
  strokeWidth = 0
) {
  return (
    <g
      key={key}
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate}) scale(${scale})`}
    >
      <path
        d="M 0 8 C -2 4.5 -10 -0.5 -10 -5.5 C -10 -9.5 -6.5 -11.5 -3.2 -10.2 C -1.2 -9.4 -0.3 -7.8 0 -6.4 C 0.3 -7.8 1.2 -9.4 3.2 -10.2 C 6.5 -11.5 10 -9.5 10 -5.5 C 10 -0.5 2 4.5 0 8 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </g>
  );
}

function renderSingleNote(
  key: string,
  x: number,
  y: number,
  scale: number,
  rotate: number,
  color: string
) {
  return (
    <g
      key={key}
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate}) scale(${scale})`}
    >
      <ellipse
        cx={-3.5}
        cy={9}
        rx={6.2}
        ry={4.6}
        transform="rotate(-22 -3.5 9)"
        fill={color}
      />
      <path
        d="M 2 7.5 L 2 -13 C 5.5 -10 11 -7 9.5 -1.5 C 8.8 1 6.8 2.2 5.6 2.8"
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function renderDoubleNote(
  key: string,
  x: number,
  y: number,
  scale: number,
  rotate: number,
  color: string
) {
  return (
    <g
      key={key}
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate}) scale(${scale})`}
    >
      <ellipse
        cx={-11}
        cy={10}
        rx={6.4}
        ry={4.6}
        transform="rotate(-18 -11 10)"
        fill={color}
      />
      <ellipse
        cx={10}
        cy={13}
        rx={6.4}
        ry={4.6}
        transform="rotate(-18 10 13)"
        fill={color}
      />
      <path
        d="M -5.5 8.5 L -2 -12 L 17 -6.5 L 15 11.5"
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1={-2.5}
        y1={-7.5}
        x2={16.4}
        y2={-2}
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </g>
  );
}

function renderSparkleStar(
  key: string,
  x: number,
  y: number,
  size: number,
  color: string
) {
  const s = size;
  const inner = size * 0.28;
  return (
    <path
      key={key}
      d={`M ${x} ${y - s} Q ${x + inner * 0.4} ${y - inner * 0.4} ${x + s} ${y} Q ${x + inner * 0.4} ${y + inner * 0.4} ${x} ${y + s} Q ${x - inner * 0.4} ${y + inner * 0.4} ${x - s} ${y} Q ${x - inner * 0.4} ${y - inner * 0.4} ${x} ${y - s} Z`}
      fill={color}
    />
  );
}

function renderRibbonBow(cx: number, cy: number, palette: FlyerVectorPalette) {
  const isInkSaver = palette.frameStrokeWidth < 5;
  return (
    <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      {/* Left fluttering tail */}
      <path
        d="M -6 8 C -22 18 -40 31 -58 43 L -45 45 L -42 52 C -26 39 -12 24 -2 12 Z"
        fill={palette.bowFill}
        stroke={isInkSaver ? palette.bowStroke : 'none'}
        strokeWidth={isInkSaver ? 2 : 0}
        strokeLinejoin="round"
      />
      {/* Right fluttering tail */}
      <path
        d="M 6 9 C 20 22 36 37 49 56 L 39 54 L 34 62 C 21 44 10 27 0 12 Z"
        fill={palette.bowFill}
        stroke={isInkSaver ? palette.bowStroke : 'none'}
        strokeWidth={isInkSaver ? 2 : 0}
        strokeLinejoin="round"
      />

      {/* Left rounded ribbon loop */}
      <path
        d="M -8 -3 C -26 -28 -68 -36 -74 -15 C -79 2 -52 14 -10 8 Z"
        fill={palette.bowFill}
        stroke={isInkSaver ? palette.bowStroke : 'none'}
        strokeWidth={isInkSaver ? 2.2 : 0}
        strokeLinejoin="round"
      />
      {/* Left loop inner hollow cutout */}
      <path
        d="M -18 1 C -33 -15 -56 -19 -59 -10 C -62 -2 -44 5 -18 3 Z"
        fill={palette.pageFill}
        stroke={isInkSaver ? palette.bowStroke : 'none'}
        strokeWidth={isInkSaver ? 1.5 : 0}
      />

      {/* Right rounded ribbon loop */}
      <path
        d="M 8 -3 C 27 -29 69 -37 74 -16 C 79 2 52 14 10 8 Z"
        fill={palette.bowFill}
        stroke={isInkSaver ? palette.bowStroke : 'none'}
        strokeWidth={isInkSaver ? 2.2 : 0}
        strokeLinejoin="round"
      />
      {/* Right loop inner hollow cutout */}
      <path
        d="M 18 1 C 34 -16 57 -20 60 -10 C 62 -2 44 5 18 3 Z"
        fill={palette.pageFill}
        stroke={isInkSaver ? palette.bowStroke : 'none'}
        strokeWidth={isInkSaver ? 1.5 : 0}
      />

      {/* Delicate hand-inked loop contour accents (reference match) */}
      <path
        d="M -60 -20 C -50 -26 -38 -25 -29 -18"
        fill="none"
        stroke={palette.bowStroke}
        strokeWidth={palette.bowStrokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M 59 -20 C 49 -26 37 -25 28 -18"
        fill="none"
        stroke={palette.bowStroke}
        strokeWidth={palette.bowStrokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M -23 2 C -17 4 -13 6 -9 7"
        fill="none"
        stroke={palette.bowStroke}
        strokeWidth={palette.bowStrokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M 23 2 C 17 4 13 6 9 7"
        fill="none"
        stroke={palette.bowStroke}
        strokeWidth={palette.bowStrokeWidth}
        strokeLinecap="round"
      />

      {/* Central rounded knot */}
      <path
        d="M -9 -6 C -4 -11 6 -11 10 -5 C 14 1 11 10 2 11 C -7 12 -14 5 -10 -3 Z"
        fill={palette.bowFill}
        stroke={palette.bowStroke}
        strokeWidth={palette.bowStrokeWidth + 0.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function renderArchedHeadline(
  text: string,
  centerX: number,
  crestY: number,
  maxWidth: number,
  palette: FlyerVectorPalette
) {
  const cleaned = text.trim().toUpperCase();
  if (!cleaned) {
    return null;
  }

  const chars = Array.from(cleaned);
  const weights = chars.map(getCharAdvanceWeight);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  // Pick a generous headline size that fits gracefully inside the wavy frame
  const desiredFontSize = 51;
  const minFontSize = 26;
  const maxAllowedSize = maxWidth / Math.max(1, totalWeight * 0.68);
  const fontSize = Math.max(minFontSize, Math.min(desiredFontSize, maxAllowedSize));

  const unitAdvance = fontSize * 0.67;
  const totalArcLen = totalWeight * unitAdvance;

  // Keep a gentle vintage arch (~42–56 degrees total sweep depending on text length)
  const targetMaxSweep = chars.length <= 12 ? 0.94 : 0.84;
  const radius = Math.max(255, totalArcLen / targetMaxSweep);
  const arcOriginY = crestY + radius;

  let cursor = -totalArcLen / 2;

  return (
    <g aria-label={cleaned}>
      {chars.map((ch, idx) => {
        const charW = weights[idx] * unitAdvance;
        const centerOffset = cursor + charW / 2;
        cursor += charW;

        if (ch === ' ') {
          return null;
        }

        const theta = centerOffset / radius;
        const x = centerX + radius * Math.sin(theta);
        const y = arcOriginY - radius * Math.cos(theta);
        const deg = (theta * 180) / Math.PI;

        return (
          <text
            key={`${idx}-${ch}`}
            x={x.toFixed(2)}
            y={y.toFixed(2)}
            transform={`rotate(${deg.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)})`}
            fill={palette.inkColor}
            fontFamily={palette.displayFont}
            fontSize={fontSize}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {ch}
          </text>
        );
      })}
    </g>
  );
}

function renderCassetteIllustration(
  cx: number,
  cy: number,
  palette: FlyerVectorPalette
) {
  return (
    <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      {/* Flowing unspooled tape ribbon looping into a heart on the right */}
      <path
        d="M 8 34 C 34 46 66 2 100 -18 C 128 -34 166 -12 162 24 C 158 58 122 72 90 58 C 68 48 64 26 78 20 C 90 15 99 27 104 35 C 106 23 114 9 127 11 C 142 14 146 38 129 54 C 108 74 68 72 34 62 C 14 56 2 76 -22 78 C -42 80 -54 66 -62 52"
        fill="none"
        stroke={palette.inkColor}
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Secondary soft tape loop accent */}
      <path
        d="M 18 22 C 36 28 54 14 70 0 C 86 -14 106 -22 126 -14"
        fill="none"
        stroke={palette.inkColor}
        strokeWidth={2.4}
        strokeLinecap="round"
      />

      {/* Tilted Retro Cassette Body */}
      <g transform="translate(-44 6) rotate(-32)">
        {/* Outer rounded cassette shell */}
        <rect
          x={-92}
          y={-56}
          width={184}
          height={112}
          rx={18}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />

        {/* Inner label frame with chamfered top corners */}
        <path
          d="M -70 -41 L 70 -41 L 79 -30 L 79 20 C 79 25 75 29 70 29 L -70 29 C -75 29 -79 25 -79 20 L -79 -30 Z"
          fill={palette.artInnerFill}
          stroke={palette.inkColor}
          strokeWidth={2.9}
          strokeLinejoin="round"
        />

        {/* Subtle label divider lines */}
        <line
          x1={-66}
          y1={-29}
          x2={66}
          y2={-29}
          stroke={palette.inkColor}
          strokeWidth={1.6}
          strokeLinecap="round"
        />

        {/* Central pill tape window */}
        <rect
          x={-52}
          y={-18}
          width={104}
          height={32}
          rx={16}
          fill={palette.pageFill}
          stroke={palette.inkColor}
          strokeWidth={2.8}
        />

        {/* Left spool reel */}
        <circle
          cx={-30}
          cy={-2}
          r={11.5}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={2.6}
        />
        <circle
          cx={-30}
          cy={-2}
          r={4.2}
          fill={palette.pageFill}
          stroke={palette.inkColor}
          strokeWidth={2}
        />

        {/* Right spool reel */}
        <circle
          cx={30}
          cy={-2}
          r={11.5}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={2.6}
        />
        <circle
          cx={30}
          cy={-2}
          r={4.2}
          fill={palette.pageFill}
          stroke={palette.inkColor}
          strokeWidth={2}
        />

        {/* Center spool bar */}
        <rect
          x={-13}
          y={-6}
          width={26}
          height={8}
          rx={4}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={2.4}
        />

        {/* Bottom tape-head trapezoidal bridge */}
        <path
          d="M -52 56 L -42 36 L 42 36 L 52 56 Z"
          fill={palette.artInnerFill}
          stroke={palette.inkColor}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <line
          x1={-34}
          y1={46}
          x2={34}
          y2={46}
          stroke={palette.inkColor}
          strokeWidth={2.2}
          strokeLinecap="round"
        />

        {/* Alignment & corner screw dots */}
        <circle cx={-26} cy={46} r={2.6} fill={palette.inkColor} />
        <circle cx={26} cy={46} r={2.6} fill={palette.inkColor} />
        <circle cx={-76} cy={42} r={3.2} fill={palette.inkColor} />
        <circle cx={76} cy={42} r={3.2} fill={palette.inkColor} />
        <line
          x1={-90}
          y1={28}
          x2={-78}
          y2={35}
          stroke={palette.inkColor}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <line
          x1={90}
          y1={28}
          x2={78}
          y2={35}
          stroke={palette.inkColor}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function renderDiscoBallIllustration(
  cx: number,
  cy: number,
  palette: FlyerVectorPalette
) {
  return (
    <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      {/* Hanging string & top collar */}
      <line
        x1={0}
        y1={-92}
        x2={0}
        y2={-64}
        stroke={palette.inkColor}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <rect
        x={-11}
        y={-68}
        width={22}
        height={10}
        rx={4}
        fill={palette.artInnerFill}
        stroke={palette.inkColor}
        strokeWidth={2.6}
      />

      {/* Playful ribbon swirl looping into a heart on the right */}
      <path
        d="M 52 26 C 78 36 108 16 118 -4 C 127 -20 112 -32 100 -22 C 94 -17 95 -9 99 -5 C 94 -11 85 -15 79 -8 C 72 0 79 14 96 18 C 118 23 134 42 114 58 C 96 72 68 62 46 50"
        fill="none"
        stroke={palette.inkColor}
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Disco Ball Sphere */}
      <g transform="translate(-8 6) rotate(-10)">
        <circle
          cx={0}
          cy={0}
          r={64}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={3.8}
        />

        {/* Selected contrasting mirror facets (flat fills only) */}
        <path
          d="M -38 -24 Q -22 -30 -8 -28 L -10 -4 Q -25 -5 -41 -2 Z"
          fill={palette.pageFill}
        />
        <path
          d="M 14 -28 Q 30 -26 42 -18 L 46 2 Q 32 -4 14 -4 Z"
          fill={palette.artInnerFill}
        />
        <path
          d="M -12 0 Q 2 0 14 0 L 12 24 Q 0 26 -10 24 Z"
          fill={palette.pageFill}
        />
        <path
          d="M -42 2 Q -28 2 -14 2 L -18 26 Q -32 23 -44 16 Z"
          fill={palette.artInnerFill}
        />
        <path
          d="M 16 24 Q 30 22 44 15 L 36 38 Q 24 44 12 45 Z"
          fill={palette.artAccentFill}
        />

        {/* Horizontal latitude bands */}
        <path
          d="M -52 -36 Q 0 -24 52 -36"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />
        <path
          d="M -62 -14 Q 0 -2 62 -14"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />
        <path
          d="M -63 10 Q 0 22 63 10"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />
        <path
          d="M -52 34 Q 0 46 52 34"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />

        {/* Vertical longitude meridians */}
        <line
          x1={0}
          y1={-64}
          x2={0}
          y2={64}
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />
        <path
          d="M 0 -64 C -26 -42 -26 42 0 64"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />
        <path
          d="M 0 -64 C 26 -42 26 42 0 64"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
        />
        <path
          d="M 0 -64 C -50 -36 -50 36 0 64"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.1}
        />
        <path
          d="M 0 -64 C 50 -36 50 36 0 64"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.1}
        />

        {/* Outer crisp ball contour on top */}
        <circle
          cx={0}
          cy={0}
          r={64}
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={3.8}
        />
      </g>

      {/* Hand-drawn sparkle stars */}
      {renderSparkleStar('disco-star-1', -94, -34, 14, palette.inkColor)}
      {renderSparkleStar('disco-star-2', -84, 48, 9, palette.inkColor)}
      {renderSparkleStar('disco-star-3', 76, -54, 12, palette.inkColor)}
      {renderSparkleStar('disco-star-4', -48, -68, 8, palette.accentLightFill)}
    </g>
  );
}

function renderCocktailsIllustration(
  cx: number,
  cy: number,
  palette: FlyerVectorPalette
) {
  return (
    <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      {/* Celebratory clink burst & floating heart at top center */}
      <line
        x1={0}
        y1={-78}
        x2={0}
        y2={-62}
        stroke={palette.inkColor}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <line
        x1={-18}
        y1={-72}
        x2={-11}
        y2={-59}
        stroke={palette.inkColor}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <line
        x1={18}
        y1={-72}
        x2={11}
        y2={-59}
        stroke={palette.inkColor}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      {renderHeart('clink-heart', 0, -40, 1.05, 0, palette.inkColor)}

      {/* Left tilted coupe glass */}
      <g transform="translate(-48 14) rotate(-17)">
        {/* Cocktail pick & cherry */}
        <line
          x1={-28}
          y1={-62}
          x2={14}
          y2={-16}
          stroke={palette.inkColor}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <circle
          cx={-14}
          cy={-46}
          r={8.5}
          fill={palette.inkColor}
          stroke={palette.inkColor}
          strokeWidth={1.8}
        />
        <circle cx={-17} cy={-49} r={2.2} fill={palette.pageFill} />

        {/* Liquid fill inside coupe */}
        <path
          d="M -42 -22 Q -20 -16 0 -22 Q 20 -28 42 -22 C 38 2 18 14 0 14 C -18 14 -38 2 -42 -22 Z"
          fill={palette.artFill}
        />
        {/* Glass bowl outline */}
        <path
          d="M -46 -36 L 46 -36 C 46 -2 24 16 0 16 C -24 16 -46 -2 -46 -36 Z"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={3.6}
          strokeLinejoin="round"
        />
        {/* Liquid surface wave */}
        <path
          d="M -41 -22 Q -20 -16 0 -22 Q 20 -28 41 -22"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        {/* Stem & oval base */}
        <line
          x1={0}
          y1={16}
          x2={0}
          y2={66}
          stroke={palette.inkColor}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <ellipse
          cx={0}
          cy={68}
          rx={26}
          ry={6.5}
          fill={palette.artInnerFill}
          stroke={palette.inkColor}
          strokeWidth={3.4}
        />
        {/* Rising bubbles */}
        <circle cx={-12} cy={-10} r={2.5} fill={palette.pageFill} />
        <circle cx={14} cy={-5} r={3} fill={palette.pageFill} />
        <circle cx={2} cy={4} r={2} fill={palette.pageFill} />
      </g>

      {/* Right tilted coupe glass */}
      <g transform="translate(48 14) rotate(17)">
        {/* Cocktail pick & cherry */}
        <line
          x1={28}
          y1={-62}
          x2={-14}
          y2={-16}
          stroke={palette.inkColor}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <circle
          cx={14}
          cy={-46}
          r={8.5}
          fill={palette.inkColor}
          stroke={palette.inkColor}
          strokeWidth={1.8}
        />
        <circle cx={11} cy={-49} r={2.2} fill={palette.pageFill} />

        {/* Liquid fill inside coupe */}
        <path
          d="M -42 -22 Q -20 -28 0 -22 Q 20 -16 42 -22 C 38 2 18 14 0 14 C -18 14 -38 2 -42 -22 Z"
          fill={palette.artFill}
        />
        {/* Glass bowl outline */}
        <path
          d="M -46 -36 L 46 -36 C 46 -2 24 16 0 16 C -24 16 -46 -2 -46 -36 Z"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={3.6}
          strokeLinejoin="round"
        />
        {/* Liquid surface wave */}
        <path
          d="M -41 -22 Q -20 -28 0 -22 Q 20 -16 41 -22"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        {/* Stem & oval base */}
        <line
          x1={0}
          y1={16}
          x2={0}
          y2={66}
          stroke={palette.inkColor}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <ellipse
          cx={0}
          cy={68}
          rx={26}
          ry={6.5}
          fill={palette.artInnerFill}
          stroke={palette.inkColor}
          strokeWidth={3.4}
        />
        {/* Rising bubbles */}
        <circle cx={12} cy={-10} r={2.5} fill={palette.pageFill} />
        <circle cx={-14} cy={-5} r={3} fill={palette.pageFill} />
        <circle cx={-2} cy={4} r={2} fill={palette.pageFill} />
      </g>

      {/* Playful sparkles */}
      {renderSparkleStar('drink-star-1', -110, -24, 10, palette.inkColor)}
      {renderSparkleStar('drink-star-2', 110, -18, 11, palette.inkColor)}
    </g>
  );
}

function renderMicrophoneIllustration(
  cx: number,
  cy: number,
  palette: FlyerVectorPalette
) {
  return (
    <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
      {/* Looping microphone cord swirling into a heart */}
      <path
        d="M -14 48 C 4 68 38 66 56 42 C 74 18 98 -22 126 -14 C 150 -8 158 24 138 46 C 118 68 82 62 72 40 C 65 26 76 12 89 15 C 99 17 104 28 106 36 C 108 24 117 12 129 16 C 141 20 140 42 122 54 C 102 68 62 74 28 74"
        fill="none"
        stroke={palette.inkColor}
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tilted Vintage Karaoke Microphone */}
      <g transform="translate(-52 2) rotate(-36)">
        {/* Capsule head */}
        <rect
          x={-28}
          y={-68}
          width={56}
          height={64}
          rx={28}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={3.8}
        />

        {/* Mesh grille curved lines */}
        <path
          d="M -25 -46 Q 0 -52 25 -46"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2}
        />
        <path
          d="M -27 -24 Q 0 -18 27 -24"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={2}
        />
        <line
          x1={-12}
          y1={-64}
          x2={-12}
          y2={-8}
          stroke={palette.inkColor}
          strokeWidth={1.9}
        />
        <line
          x1={0}
          y1={-67}
          x2={0}
          y2={-5}
          stroke={palette.inkColor}
          strokeWidth={1.9}
        />
        <line
          x1={12}
          y1={-64}
          x2={12}
          y2={-8}
          stroke={palette.inkColor}
          strokeWidth={1.9}
        />

        {/* Center equator band */}
        <rect
          x={-30}
          y={-41}
          width={60}
          height={10}
          rx={5}
          fill={palette.pageFill}
          stroke={palette.inkColor}
          strokeWidth={2.8}
        />

        {/* Collar ring */}
        <rect
          x={-18}
          y={-8}
          width={36}
          height={10}
          rx={4}
          fill={palette.artInnerFill}
          stroke={palette.inkColor}
          strokeWidth={3}
        />

        {/* Tapered handle */}
        <path
          d="M -16 2 L 16 2 L 12 68 C 11 74 7 77 0 77 C -7 77 -11 74 -12 68 Z"
          fill={palette.artInnerFill}
          stroke={palette.inkColor}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />

        {/* Power switch pill */}
        <rect
          x={-5}
          y={18}
          width={10}
          height={20}
          rx={5}
          fill={palette.artFill}
          stroke={palette.inkColor}
          strokeWidth={2.4}
        />
        <circle cx={0} cy={24} r={2.2} fill={palette.inkColor} />
      </g>

      {/* Sound burst accents near mic head */}
      {renderSparkleStar('mic-star-1', -116, -42, 11, palette.inkColor)}
      {renderSingleNote('mic-note-1', 28, -52, 0.95, 14, palette.inkColor)}
    </g>
  );
}

export function FlyerCanvas({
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
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;

  // Frame inset safely inside the 36pt margin on all sides
  const frameLeft = marginPt + 10;
  const frameRight = widthPt - marginPt - 10;
  const frameTop = marginPt + 22;
  const frameBottom = heightPt - marginPt - 12;
  const frameWidth = frameRight - frameLeft;
  const frameHeight = frameBottom - frameTop;

  // Proportional vertical anchor block (650pt core design height centered inside frame)
  const coreHeight = 650;
  const baseY = frameTop + (frameHeight - coreHeight) * 0.48;

  const displayHeadline = headline.trim() || 'GIRLS PARTY';
  const displayTagline = tagline.trim();
  const displayActivities = activities.trim();
  const displayDate = eventDate.trim().toUpperCase();
  const displayEntry = entryTime.trim();
  const displayVenue = venueName.trim();
  const displayAddress = addressContact.trim();

  // Dynamic font sizing so longer lines stay well inside the wavy border
  const safeTextWidth = frameWidth - 96;
  const dateFontSize = Math.max(
    18,
    Math.min(31, safeTextWidth / Math.max(10, displayDate.length * 0.62))
  );
  const activitiesFontSize = Math.max(
    14,
    Math.min(21, safeTextWidth / Math.max(14, displayActivities.length * 0.48))
  );
  const entryFontSize = Math.max(
    13,
    Math.min(19.5, safeTextWidth / Math.max(14, displayEntry.length * 0.46))
  );
  const addressFontSize = Math.max(
    9.5,
    Math.min(12.5, safeTextWidth / Math.max(24, displayAddress.length * 0.52))
  );

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const wavyPath = buildOrganicWavyFramePath(
    frameLeft,
    frameTop,
    frameRight,
    frameBottom
  );

  const leftMarginX = frameLeft + 54;
  const rightMarginX = frameRight - 54;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayHeadline} Printable Flyer`}
      >
        {/* Full-bleed flat sheet background */}
        <rect
          x={0}
          y={0}
          width={widthPt}
          height={heightPt}
          fill={palette.pageFill}
        />

        {/* Organic Hand-Drawn Wavy Border & Top Ribbon Bow */}
        {showFrameBow ? (
          <g>
            <path
              d={wavyPath}
              fill="none"
              stroke={palette.frameStroke}
              strokeWidth={palette.frameStrokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {renderRibbonBow(centerX, frameTop + 4, palette)}
          </g>
        ) : null}

        {/* Scattered Hearts & Music Notes in Frame Margins */}
        {showAccents ? (
          <g>
            {/* Left column floating accents */}
            {renderHeart(
              'h-l1',
              leftMarginX + 10,
              baseY + 72,
              1.1,
              -18,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}
            {renderHeart(
              'h-l2',
              leftMarginX + 12,
              baseY + 148,
              0.82,
              -22,
              palette.inkColor
            )}
            {renderHeart(
              'h-l3',
              leftMarginX - 4,
              baseY + 252,
              1.35,
              -16,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}
            {renderHeart(
              'h-l4',
              leftMarginX + 6,
              baseY + 318,
              0.78,
              12,
              palette.inkColor
            )}
            {renderDoubleNote(
              'n-l1',
              leftMarginX + 26,
              baseY + 378,
              1.18,
              -8,
              palette.inkColor
            )}
            {renderHeart(
              'h-l5',
              leftMarginX + 10,
              baseY + 448,
              0.74,
              14,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}
            {renderHeart(
              'h-l6',
              leftMarginX - 4,
              baseY + 522,
              1.28,
              -26,
              palette.inkColor
            )}
            {renderHeart(
              'h-l7',
              leftMarginX + 18,
              baseY + 608,
              0.76,
              16,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}

            {/* Right column floating accents */}
            {renderHeart(
              'h-r1',
              rightMarginX - 10,
              baseY + 94,
              1.22,
              24,
              palette.inkColor
            )}
            {renderSingleNote(
              'n-r1',
              rightMarginX - 6,
              baseY + 232,
              1.12,
              18,
              palette.inkColor
            )}
            {renderHeart(
              'h-r2',
              rightMarginX + 6,
              baseY + 308,
              0.78,
              16,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}
            {renderHeart(
              'h-r3',
              rightMarginX + 4,
              baseY + 408,
              1.48,
              16,
              palette.inkColor
            )}
            {renderHeart(
              'h-r4',
              rightMarginX - 8,
              baseY + 518,
              1.18,
              -14,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}
            {renderHeart(
              'h-r5',
              rightMarginX + 2,
              baseY + 610,
              0.84,
              18,
              palette.inkColor
            )}

            {/* Subtle inner accents below centerpiece art */}
            {renderHeart(
              'h-c1',
              centerX - 38,
              baseY + 412,
              0.78,
              -16,
              palette.accentLightFill,
              palette.accentLightStroke,
              palette.accentLightStrokeWidth
            )}
            {renderSingleNote(
              'n-c1',
              centerX + 54,
              baseY + 408,
              0.92,
              8,
              palette.inkColor
            )}
          </g>
        ) : null}

        {/* 1. Top Tagline */}
        {displayTagline ? (
          <text
            x={centerX}
            y={baseY + 86}
            fill={palette.inkColor}
            fontFamily={palette.scriptSerifFont}
            fontSize={19}
            fontStyle="italic"
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayTagline}
          </text>
        ) : null}

        {/* 2. Arched Main Headline */}
        {renderArchedHeadline(
          displayHeadline,
          centerX,
          baseY + 158,
          frameWidth - 108,
          palette
        )}

        {/* 3. Centerpiece Hand-Drawn Vector Illustration */}
        {illustrationId === 'cassette'
          ? renderCassetteIllustration(centerX, baseY + 294, palette)
          : illustrationId === 'disco'
            ? renderDiscoBallIllustration(centerX, baseY + 294, palette)
            : illustrationId === 'cocktails'
              ? renderCocktailsIllustration(centerX, baseY + 294, palette)
              : renderMicrophoneIllustration(centerX, baseY + 294, palette)}

        {/* 4. Activities / Highlights Line */}
        {displayActivities ? (
          <text
            x={centerX}
            y={baseY + 462}
            fill={palette.inkColor}
            fontFamily={palette.scriptSerifFont}
            fontSize={activitiesFontSize}
            fontStyle="italic"
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayActivities}
          </text>
        ) : null}

        {/* 5. Event Date */}
        {displayDate ? (
          <text
            x={centerX}
            y={baseY + 516}
            fill={palette.inkColor}
            fontFamily={palette.displayFont}
            fontSize={dateFontSize}
            fontWeight={700}
            letterSpacing={1.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayDate}
          </text>
        ) : null}

        {/* 6. Entry & Time */}
        {displayEntry ? (
          <text
            x={centerX}
            y={baseY + 556}
            fill={palette.inkColor}
            fontFamily={palette.scriptSerifFont}
            fontSize={entryFontSize}
            fontStyle="italic"
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayEntry}
          </text>
        ) : null}

        {/* 7. Venue Name & Address / Contact */}
        {displayVenue ? (
          <text
            x={centerX}
            y={baseY + 602}
            fill={palette.inkColor}
            fontFamily={palette.footerFont}
            fontSize={13}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayVenue}
          </text>
        ) : null}

        {displayAddress ? (
          <text
            x={centerX}
            y={baseY + 621}
            fill={palette.mutedInk}
            fontFamily={palette.footerFont}
            fontSize={addressFontSize}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayAddress}
          </text>
        ) : null}

        {/* Conditional Free-Tier Footer Watermark (Never rendered on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={heightPt - 16}
            fill="#8C8C8C"
            fontFamily={palette.footerFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
