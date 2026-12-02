import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

export type Axis = { label: string; a: number; b: number };   // 0..1, already normalised

/** Radar that fills one axis at a time, as each is mentioned. Never shown
 *  complete from the start: an eight-sided blob is unreadable all at once. */
export const Radar: React.FC<{
  axes: Axis[]; size?: number; delay?: number; per?: number; portrait?: boolean;
}> = ({ axes, size = 330, delay = 0, per = 40, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const R = size / 2 - (portrait ? 74 : 68);
  const c = size / 2;
  const pt = (i: number, r: number) => {
    const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [c + Math.cos(ang) * R * r, c + Math.sin(ang) * R * r];
  };
  const prog = axes.map((_, i) =>
    spring({ frame: frame - delay - i * per, fps, config: theme.spring.smooth }));

  const poly = (key: "a" | "b") => axes
    .map((ax, i) => pt(i, ax[key] * prog[i]).join(",")).join(" ");

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      {[0.33, 0.66, 1].map((r, i) => (
        <polygon key={i} points={axes.map((_, j) => pt(j, r).join(",")).join(" ")}
          stroke={theme.colors.line} strokeWidth="1.5" fill="none"/>
      ))}
      {axes.map((_, i) => (
        <line key={i} x1={c} y1={c} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]}
          stroke={theme.colors.line} strokeWidth="1.5"/>
      ))}
      <polygon points={poly("b")} fill={theme.colors.accent} fillOpacity="0.14"
        stroke={theme.colors.accent} strokeWidth="2.5" strokeDasharray="6 4"/>
      <polygon points={poly("a")} fill={theme.colors.primary} fillOpacity="0.22"
        stroke={theme.colors.primary} strokeWidth="3"/>
      {axes.map((ax, i) => {
        const [x, y] = pt(i, 1.24);
        return (
          <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
            fontSize={portrait ? 18 : 16} fontWeight={600} letterSpacing="0.06em"
            fill={theme.colors.textDim} opacity={prog[i]}
            style={{ textTransform: "uppercase" }}>{ax.label}</text>
        );
      })}
    </svg>
  );
};
