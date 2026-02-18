import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

const FeatureItem: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const translateX = spring({ frame: frame - delay, fps, from: -100, to: 0 });

  return (
    <h3
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        fontSize: 60,
        margin: "20px 0",
        color: "#fff",
        fontFamily: "monospace",
        borderLeft: "5px solid #44f",
        paddingLeft: 20,
      }}
    >
      {text}
    </h3>
  );
};

export const Features: React.FC = () => {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "flex-start", paddingLeft: 200 }}>
      <FeatureItem text="Programmable Gateway" delay={0} />
      <FeatureItem text="Modular Middleware" delay={15} />
      <FeatureItem text="Distributed Auth" delay={30} />
      <FeatureItem text="High Performance" delay={45} />
    </AbsoluteFill>
  );
};
