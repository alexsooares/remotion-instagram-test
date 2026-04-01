"use client";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Props {
  title: string;
  subtitle: string;
  bgColor: string;
  accentColor: string;
}

export function TextSlide({ title, subtitle, bgColor, accentColor }: Props) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 25], [60, 0], { extrapolateRight: "clamp" });

  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: "clamp" });
  const subtitleY = interpolate(frame, [20, 45], [40, 0], { extrapolateRight: "clamp" });

  const lineScale = spring({ fps, frame: frame - 10, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, justifyContent: "center", alignItems: "center", padding: 60 }}>
      {/* Linha decorativa */}
      <div style={{
        width: `${lineScale * 120}px`,
        height: 4,
        backgroundColor: accentColor,
        marginBottom: 40,
        borderRadius: 2,
      }} />

      <h1 style={{
        fontSize: 80,
        fontWeight: 900,
        color: "#ffffff",
        textAlign: "center",
        lineHeight: 1.1,
        opacity: titleOpacity,
        transform: `translateY(${titleY}px)`,
        fontFamily: "system-ui, -apple-system, sans-serif",
        marginBottom: 24,
      }}>
        {title}
      </h1>

      <p style={{
        fontSize: 36,
        color: accentColor,
        textAlign: "center",
        opacity: subtitleOpacity,
        transform: `translateY(${subtitleY}px)`,
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontWeight: 500,
      }}>
        {subtitle}
      </p>
    </AbsoluteFill>
  );
}
