import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

/** All glyphs are drawn in theme colours. No emoji, no club crests, no official
 *  trophy artwork — these are generic silhouettes in our own palette. */
type G = { size?: number; color?: string; delay?: number };

const useDraw = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: theme.spring.snappy });
};

const Svg: React.FC<{ size: number; children: React.ReactNode; p: number }> =
({ size, children, p }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none"
    style={{ opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`,
      overflow: "visible" }}>{children}</svg>
);

export const Shirt: React.FC<G> = ({ size = 44, color = theme.colors.textDim, delay }) => {
  const p = useDraw(delay);
  return <Svg size={size} p={p}>
    <path d="M17 7 L10 11 L6 19 L12 22 L12 41 L36 41 L36 22 L42 19 L38 11 L31 7
             C31 12 17 12 17 7 Z" stroke={color} strokeWidth="2.6"
      strokeLinejoin="round" fill="none"/>
  </Svg>;
};

export const Ball: React.FC<G> = ({ size = 44, color = theme.colors.textDim, delay }) => {
  const p = useDraw(delay);
  return <Svg size={size} p={p}>
    <circle cx="24" cy="24" r="17" stroke={color} strokeWidth="2.6"/>
    <path d="M24 13 L32 19 L29 29 L19 29 L16 19 Z" stroke={color} strokeWidth="2.2"
      strokeLinejoin="round" fill={color} fillOpacity="0.18"/>
    <path d="M24 7 L24 13 M40 19 L32 19 M8 19 L16 19 M31 40 L29 29 M17 40 L19 29"
      stroke={color} strokeWidth="2.2"/>
  </Svg>;
};

/** Assist: a curved pass arriving at a target. */
export const PassArc: React.FC<G> = ({ size = 44, color = theme.colors.textDim, delay }) => {
  const p = useDraw(delay);
  return <Svg size={size} p={p}>
    <circle cx="8" cy="36" r="3.4" fill={color}/>
    <path d="M9 34 C18 10 30 8 39 16" stroke={color} strokeWidth="2.6"
      strokeDasharray="60" strokeDashoffset={60 - 60 * p} strokeLinecap="round"/>
    <path d="M33 13 L39 16 L36 22" stroke={color} strokeWidth="2.6"
      strokeLinecap="round" strokeLinejoin="round" opacity={p}/>
  </Svg>;
};

export const Trophy: React.FC<G> = ({ size = 44, color = theme.colors.gold, delay }) => {
  const p = useDraw(delay);
  return <Svg size={size} p={p}>
    <path d="M16 8 H32 V20 C32 26 28 29 24 29 C20 29 16 26 16 20 Z"
      stroke={color} strokeWidth="2.6" strokeLinejoin="round"
      fill={color} fillOpacity="0.14"/>
    <path d="M16 11 H11 V15 C11 19 13 21 16 21 M32 11 H37 V15 C37 19 35 21 32 21"
      stroke={color} strokeWidth="2.4"/>
    <path d="M24 29 V35 M17 39 H31 M19 35 H29 L31 39 H17 Z"
      stroke={color} strokeWidth="2.4" strokeLinejoin="round"/>
  </Svg>;
};

/** Deliberately a different shape from the league trophy. */
export const BigCup: React.FC<G> = ({ size = 64, color = theme.colors.gold, delay }) => {
  const p = useDraw(delay);
  return <Svg size={size} p={p}>
    <path d="M14 7 H34 V17 C34 25 30 30 24 30 C18 30 14 25 14 17 Z"
      stroke={color} strokeWidth="2.4" fill={color} fillOpacity="0.16"/>
    <path d="M14 10 C7 11 5 16 8 20 C10 22 13 22 15 21" stroke={color} strokeWidth="2.2" fill="none"/>
    <path d="M34 10 C41 11 43 16 40 20 C38 22 35 22 33 21" stroke={color} strokeWidth="2.2" fill="none"/>
    <path d="M24 30 V36 M16 41 H32 L30 36 H18 Z" stroke={color} strokeWidth="2.4" strokeLinejoin="round"/>
  </Svg>;
};

export const Medal: React.FC<G> = ({ size = 44, color = theme.colors.gold, delay }) => {
  const p = useDraw(delay);
  return <Svg size={size} p={p}>
    <path d="M16 6 L22 22 M32 6 L26 22" stroke={color} strokeWidth="2.6" strokeLinecap="round"/>
    <circle cx="24" cy="31" r="11" stroke={color} strokeWidth="2.6"
      fill={color} fillOpacity="0.14"/>
    <circle cx="24" cy="31" r="4.4" stroke={color} strokeWidth="2.2"/>
  </Svg>;
};

/** A fragment of pitch with two position markers; one is the role in question. */
export const RoleMark: React.FC<G & { alt?: string }> =
({ size = 120, color = theme.colors.primary, delay }) => {
  const p = useDraw(delay);
  const p2 = useDraw((delay ?? 0) + 10);
  return <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <rect x="6" y="6" width="108" height="108" rx="4" stroke={theme.colors.line} strokeWidth="2"/>
    <line x1="6" y1="60" x2="114" y2="60" stroke={theme.colors.line} strokeWidth="2"/>
    <circle cx="60" cy="60" r="20" stroke={theme.colors.line} strokeWidth="2"/>
    <circle cx="44" cy="76" r={9 * p} fill={color}/>
    <circle cx="76" cy="44" r={9 * p2} fill={theme.colors.textDim} fillOpacity="0.4"/>
  </svg>;
};

/** League × season grid with exactly one cell lit. */
export const SeasonGrid: React.FC<G> = ({ size = 120, color = theme.colors.primary, delay = 0 }) => {
  const cells = [] as React.ReactNode[];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const i = r * 5 + c;
    const p = spring({ frame: frame - delay - i * 1.4, fps, config: theme.spring.snappy });
    const lit = r === 1 && c === 3;
    cells.push(<rect key={i} x={6 + c * 22} y={14 + r * 22} width={16} height={16} rx={2}
      fill={lit ? color : theme.colors.line} opacity={p} />);
  }
  return <svg width={size} height={size} viewBox="0 0 120 120" fill="none">{cells}</svg>;
};

/** Three weight bars at different heights — the idea of weighting, not the numbers. */
export const Weights: React.FC<G> = ({ size = 120, color = theme.colors.primary, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hs = [0.9, 0.55, 0.3];
  return <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    {hs.map((h, i) => {
      const p = spring({ frame: frame - delay - i * 6, fps, config: theme.spring.smooth });
      const hh = 86 * h * p;
      return <rect key={i} x={16 + i * 32} y={102 - hh} width={22} height={hh} rx={3}
        fill={i === 0 ? color : theme.colors.line}/>;
    })}
    <line x1="8" y1="104" x2="112" y2="104" stroke={theme.colors.line} strokeWidth="2"/>
  </svg>;
};
