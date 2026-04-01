"use client";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";

interface Props {
  imageUrl: string;
  caption: string;
  accentColor: string;
}

export function PhotoSlide({ imageUrl, caption, accentColor }: Props) {
  const frame = useCurrentFrame();

  // Ken Burns: zoom lento na imagem
  const scale = interpolate(frame, [0, 90], [1, 1.08], { extrapolateRight: "clamp" });

  const captionOpacity = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: "clamp" });
  const captionY = interpolate(frame, [15, 35], [30, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      {/* Imagem com Ken Burns */}
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <Img
          src={imageUrl}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Gradiente inferior */}
      <AbsoluteFill style={{
        background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)",
      }} />

      {/* Legenda */}
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 48px 80px" }}>
        <div style={{
          opacity: captionOpacity,
          transform: `translateY(${captionY}px)`,
        }}>
          <div style={{
            width: 50,
            height: 4,
            backgroundColor: accentColor,
            borderRadius: 2,
            marginBottom: 16,
          }} />
          <p style={{
            fontSize: 42,
            color: "#ffffff",
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontWeight: 700,
            lineHeight: 1.3,
            maxWidth: 600,
          }}>
            {caption}
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
