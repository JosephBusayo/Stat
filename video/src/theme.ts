// Single source of truth. Palette from docs/research-report.md §6.
import { Easing } from "remotion";

export const theme = {
  colors: {
    bg: "#EDF1EC",        // chalk
    bgAlt: "#FAFBF9",     // paper
    primary: "#2F6F5E",   // pitch green — THE hero colour, one element per frame
    accent: "#C2673F",    // terracotta
    gold: "#D9A520",
    text: "#15201C",      // ink
    textDim: "#6E7D75",
    line: "#DCE3DD",
    glow: "rgba(47, 111, 94, 0.28)",
  },
  fonts: {
    display: "Satoshi, Inter, sans-serif",
    body: "Archivo, Inter, sans-serif",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
} as const;
