import React from "react";
import { staticFile } from "remotion";

// Brand type, self-hosted so a render never depends on a network fetch.
// Satoshi (ITF Free Font License) for display; Archivo (OFL) for body.
// Inter is the fallback and is only reached if a file fails to load.
const FACES: [string, string, number][] = [
  ["Satoshi", "Satoshi-Regular.ttf", 400],
  ["Satoshi", "Satoshi-Medium.ttf", 500],
  ["Satoshi", "Satoshi-Bold.ttf", 700],
  ["Satoshi", "Satoshi-Black.ttf", 900],
  ["Archivo", "Archivo-400.ttf", 400],
  ["Archivo", "Archivo-500.ttf", 500],
  ["Archivo", "Archivo-600.ttf", 600],
  ["Archivo", "Archivo-700.ttf", 700],
  ["Archivo", "Archivo-800.ttf", 800],
];

export const FontFaces: React.FC = () => (
  <style>
    {FACES.map(
      ([family, file, weight]) =>
        `@font-face{font-family:'${family}';` +
        `src:url('${staticFile("fonts/" + file)}') format('truetype');` +
        `font-weight:${weight};font-style:normal;font-display:block}`,
    ).join("")}
  </style>
);
