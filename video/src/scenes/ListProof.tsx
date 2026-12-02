import React from "react";
import { ListEntry, ListEntryData } from "./ListEntry";

/** Layout proof for the top-five entries. The player and every number here is
 *  a placeholder and is labelled as such on the frame. Real names and figures
 *  go in once the stats API is available — nothing else about the scene changes. */
export const PROOF: ListEntryData = {
  rank: 3,
  name: "Player Name", club: "Club", season: "20XX/XX",
  image: "de-bruyne-city-2016-crop.jpg", credit: "placeholder image", focus: "50% 16%",
  metrics: [
    { label: "Assists", them: 16, kdb: 20, at: 70 },
    { label: "Chances created", them: 118, kdb: 136, at: 150 },
    { label: "Goals", them: 11, kdb: 13, at: 230 },
  ],
  axes: [
    { label: "Creating", a: 1.0, b: 0.84 },
    { label: "Scoring", a: 0.78, b: 0.66 },
    { label: "Passing", a: 0.92, b: 0.88 },
    { label: "Carrying", a: 0.7, b: 0.81 },
    { label: "Defending", a: 0.46, b: 0.62 },
    { label: "Minutes", a: 0.88, b: 0.74 },
  ],
  axesAt: 60,
  verdictAt: 300,
  verdict: "Same output. Different job — he did it from deeper, with less of the ball.",
  placeholder: true,
};

export const S12ListProof: React.FC<{ portrait?: boolean }> = ({ portrait }) => (
  <ListEntry d={PROOF} portrait={portrait} />
);
