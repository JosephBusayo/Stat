import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, PlayerCard, SceneExit, WordReveal } from "../components/Motion";

export const Hook: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // The rule under the eyebrow wipes in from the left — movement inside 15 frames.
  const rule = spring({ frame: frame - 6, fps, config: theme.spring.snappy });
  const pad = portrait ? "96px 76px 190px" : "96px";

  return (
    <Frame>
      <SceneExit>
      <AbsoluteFill style={{
        display: "flex", flexDirection: portrait ? "column" : "row",
        alignItems: "center", justifyContent: "center",
        gap: portrait ? 64 : 86, padding: pad,
      }}>
        <PlayerCard src="de-bruyne.jpg" credit="joshjdss / CC BY 2.0" focus="56% 10%"
          delay={0} zoomTo={1.1}
          style={{ flex: "none", width: portrait ? "84%" : 600, aspectRatio: "4 / 5" }}/>

        <div style={{ flex: portrait ? "none" : 1, display: "flex", flexDirection: "column",
          gap: 30, minWidth: 0, width: portrait ? "100%" : undefined }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ height: 4, width: 78 * rule, background: theme.colors.primary,
              borderRadius: 2, transformOrigin: "left center" }}/>
            <Entrance delay={10} y={18}>
              <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em",
                textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>
                Central midfield · The Replacement
              </div>
            </Entrance>
          </div>

          <WordReveal
            text="Who could replace Kevin De Bruyne?"
            delay={18} per={3} heroWords={["Kevin", "De", "Bruyne"]}
            style={{ fontFamily: theme.fonts.display, fontWeight: 800,
              fontSize: portrait ? 80 : 94, lineHeight: 1.0, letterSpacing: "-.028em" }}/>

          <Entrance delay={44} y={26}>
            <div style={{ fontSize: portrait ? 27 : 28, color: theme.colors.textDim,
              lineHeight: 1.45, maxWidth: "24em" }}>
              Not who you would{" "}
              <em style={{ fontStyle: "italic", color: theme.colors.text, fontWeight: 600 }}>want</em>.
              {" "}Who could actually have done the job.
            </div>
          </Entrance>
        </div>
      </AbsoluteFill>
      </SceneExit>
    </Frame>
  );
};
