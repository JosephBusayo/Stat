import React from "react";
import { FontFaces } from "./Fonts";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

/** Soft moving pitch-light wash. Never a flat background. */
export const BgMesh: React.FC = () => {
  const f = useCurrentFrame();
  const d1 = Math.sin(f / 55) * 50;
  const d2 = Math.cos(f / 70) * 40;
  const d3 = Math.sin(f / 95) * 30;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg, overflow: "hidden" }}>
      {/* mown-stripe texture, drifting a few px so it never looks printed on */}
      <AbsoluteFill style={{
        background: `repeating-linear-gradient(0deg, rgba(47,111,94,.016) 0 72px, rgba(47,111,94,0) 72px 144px)`,
        transform: `translateY(${d3}px)`,
      }}/>
      <div style={{ position: "absolute", width: 1500, height: 1500, borderRadius: "50%",
        top: -620, left: -380 + d1, filter: "blur(60px)",
        background: `radial-gradient(circle, ${theme.colors.primary}1f, transparent 62%)` }}/>
      <div style={{ position: "absolute", width: 1100, height: 1100, borderRadius: "50%",
        bottom: -520, right: -320 - d2, filter: "blur(80px)",
        background: `radial-gradient(circle, ${theme.colors.accent}16, transparent 65%)` }}/>
    </AbsoluteFill>
  );
};

/** Unifies photos from different photographers and years into one look. */
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.primary,
      mixBlendMode: "soft-light", opacity: 0.06 }}/>
    <AbsoluteFill style={{ background:
      "linear-gradient(180deg, rgba(0,0,0,0.05), transparent 26%, transparent 74%, rgba(0,0,0,0.08))" }}/>
  </AbsoluteFill>
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return <AbsoluteFill style={{ pointerEvents: "none", backgroundImage: noise,
    backgroundSize: "220px",
    backgroundPosition: `${(f * 7) % 220}px ${(f * 13) % 220}px`,
    opacity: 0.045, mixBlendMode: "multiply" }}/>;
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background:
    "radial-gradient(ellipse at center, transparent 58%, rgba(21,32,29,0.14) 100%)" }}/>
);

/** Channel watermark.
 *
 *  Placed inset from the edges rather than tucked into a corner. A corner mark
 *  is removed by a few per cent of crop; this one sits far enough in that
 *  cropping it away also takes visible content with it. Low opacity and a
 *  position clear of the content column keep it off the viewer's reading path.
 *  It breathes very slightly so a single frame-grab does not reproduce it
 *  cleanly across the whole video. */
export const Watermark: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 90) * 0.6;
  // Centred near the top and faded: readable if you look for it, ignorable if
  // you don't, and impossible to crop away without cutting into the picture.
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{
        position: "absolute",
        left: "50%", top: portrait ? "9.2%" : "8.2%",
        transform: `translate(-50%, ${drift}px)`,
        display: "flex", alignItems: "center", gap: portrait ? 10 : 9,
        opacity: 0.17,
      }}>
        <div style={{ width: portrait ? 4 : 3, height: portrait ? 24 : 21,
          background: theme.colors.primary, borderRadius: 2, opacity: .9 }}/>
        <div style={{
          fontFamily: theme.fonts.display, fontWeight: 700,
          fontSize: portrait ? 22 : 20, letterSpacing: ".22em",
          textTransform: "uppercase", color: theme.colors.text,
        }}>Stat for Stat</div>
      </div>
    </AbsoluteFill>
  );
};

export const Frame: React.FC<{ children: React.ReactNode; portrait?: boolean }> = ({ children, portrait }) => (
  <AbsoluteFill style={{ fontFamily: theme.fonts.body, color: theme.colors.text,
    fontFeatureSettings: '"tnum" 1' }}>
    <FontFaces />
    <BgMesh />
    {children}
    <Grade />
    <Grain />
    <Vignette />
    <Watermark portrait={portrait} />
  </AbsoluteFill>
);
