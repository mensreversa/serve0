import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const Code: React.FC = () => {
  const frame = useCurrentFrame();
  const text = `const gateway = new Serve0();\ngateway.use(Auth());\ngateway.listen(8080);`;
  const charsShown = Math.floor(frame / 1.5);

  return (
    <AbsoluteFill
      style={{
        padding: 100,
        fontFamily: "monospace",
        color: "#aef",
        fontSize: 50,
        whiteSpace: "pre",
        justifyContent: "center",
      }}
    >
      <div style={{ borderLeft: "4px solid #44f", paddingLeft: 40 }}>
        {text.slice(0, charsShown)}
        <span style={{ opacity: frame % 20 < 10 ? 1 : 0 }}>|</span>
      </div>
    </AbsoluteFill>
  );
};
