"use client";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Props {
  label: string;
  accentColor: string;
}

export function CountdownSlide({ label, accentColor }: Props) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const number = Math.ceil((durationInFrames - frame) / fps);
  const displayed = Math.max(1, Math.min(3, number));

  const scale = spring({ fps, frame: frame % fps, config: { damping: 8, stiffness: 200 } });
  const opacity = interpolate(frame % fps, [0, 6, fps - 6, fps], [0, 1, 1, 0], { extrapolateRight: "clamp" });

  const ringProgress = interpolate(frame, [0, durationInFrames], [0, 1]);
  const circumference = 2 * Math.PI * 120;
  const dashOffset = circumference * (1 - ringProgress);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center" }}>
      {/* Anel de progresso SVG */}
      <svg width="320" height="320" style={{ position: "absolute" }}>
        <circle cx="160" cy="160" r="120" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <circle
          cx="160" cy="160" r="120"
          fill="none"
          stroke={accentColor}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform="rotate(-90 160 160)"
          style={{ transition: "stroke-dashoffset 0.1s linear" }}
        />
      </svg>

      {/* Número */}
      <div style={{
        fontSize: 160,
        fontWeight: 900,
        color: "#ffffff",
        opacity,
        transform: `scale(${scale})`,
        fontFamily: "system-ui, sans-serif",
        lineHeight: 1,
      }}>
        {displayed}
      </div>

      {/* Label */}
      <p style={{
        position: "absolute",
        bottom: 180,
        fontSize: 36,
        color: accentColor,
        fontFamily: "system-ui, sans-serif",
        fontWeight: 600,
        letterSpacing: 4,
        textTransform: "uppercase",
      }}>
        {label}
      </p>
    </AbsoluteFill>
  );
}
