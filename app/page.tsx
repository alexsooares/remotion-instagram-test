"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Composition, Series } from "remotion";

// Player só carrega no client (sem SSR)
const Player = dynamic(() => import("@remotion/player").then((m) => m.Player), { ssr: false });

// ── Importar slides ──────────────────────────────────────────────────────────
import { TextSlide } from "@/components/remotion/TextSlide";
import { PhotoSlide } from "@/components/remotion/PhotoSlide";
import { CountdownSlide } from "@/components/remotion/CountdownSlide";

// ── Composição completa: Text → Photo → Text ─────────────────────────────────
function ReelsComposition({
  title, subtitle, imageUrl, caption, bgColor, accentColor,
}: {
  title: string; subtitle: string; imageUrl: string;
  caption: string; bgColor: string; accentColor: string;
}) {
  return (
    <Series>
      <Series.Sequence durationInFrames={60}>
        <TextSlide title={title} subtitle={subtitle} bgColor={bgColor} accentColor={accentColor} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <PhotoSlide imageUrl={imageUrl} caption={caption} accentColor={accentColor} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <TextSlide title="Re-Magic" subtitle="Transforme renders em fotos reais" bgColor="#0f0f0f" accentColor={accentColor} />
      </Series.Sequence>
    </Series>
  );
}

// ── Templates ────────────────────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: "reels",
    label: "🎬 Reels Completo",
    component: ReelsComposition,
    durationInFrames: 240,
    defaultProps: {
      title: "Arquitetura Moderna",
      subtitle: "Renderização Fotorrealista",
      imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1080&q=90",
      caption: "Cada detalhe pensado para transformar sua visão em realidade",
      bgColor: "#0a0f1e",
      accentColor: "#00aab6",
    },
  },
  {
    id: "photo",
    label: "🖼️ Foto com Legenda",
    component: PhotoSlide,
    durationInFrames: 90,
    defaultProps: {
      imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1080&q=90",
      caption: "Seu projeto com acabamento profissional e realismo fotográfico",
      accentColor: "#ff6b35",
    },
  },
  {
    id: "countdown",
    label: "⏱️ Contagem Regressiva",
    component: CountdownSlide,
    durationInFrames: 90,
    defaultProps: {
      label: "Chegando em breve",
      accentColor: "#a855f7",
    },
  },
];

// ── Página ───────────────────────────────────────────────────────────────────
export default function Home() {
  const [activeTemplate, setActiveTemplate] = useState(TEMPLATES[0]);
  const [editing, setEditing] = useState<Record<string, string>>({});

  const currentProps = { ...activeTemplate.defaultProps, ...editing } as unknown as Record<string, unknown>;

  const editableFields: Record<string, { key: string; label: string }[]> = {
    reels: [
      { key: "title", label: "Título" },
      { key: "subtitle", label: "Subtítulo" },
      { key: "caption", label: "Legenda da foto" },
      { key: "imageUrl", label: "URL da imagem" },
      { key: "bgColor", label: "Cor de fundo (hex)" },
      { key: "accentColor", label: "Cor destaque (hex)" },
    ],
    photo: [
      { key: "imageUrl", label: "URL da imagem" },
      { key: "caption", label: "Legenda" },
      { key: "accentColor", label: "Cor destaque (hex)" },
    ],
    countdown: [
      { key: "label", label: "Texto" },
      { key: "accentColor", label: "Cor destaque (hex)" },
    ],
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="border-b border-white/10 px-6 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-sm font-bold">R</div>
        <h1 className="text-lg font-bold">Remotion Instagram Editor</h1>
        <span className="ml-2 text-xs text-white/40 bg-white/10 px-2 py-0.5 rounded-full">Teste · 9:16</span>
      </div>

      <div className="flex gap-6 p-6 max-w-6xl mx-auto">
        {/* Sidebar */}
        <div className="w-72 flex-shrink-0 space-y-4">
          {/* Templates */}
          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Templates</p>
            <div className="space-y-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setActiveTemplate(t); setEditing({}); }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeTemplate.id === t.id
                      ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-300"
                      : "bg-white/5 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Campos editáveis */}
          <div>
            <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Personalizar</p>
            <div className="space-y-3">
              {editableFields[activeTemplate.id]?.map(({ key, label }) => (
                <div key={key}>
                  <label className="text-xs text-white/50 mb-1 block">{label}</label>
                  {key.includes("Color") ? (
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={(currentProps[key] as string) || "#ffffff"}
                        onChange={(e) => setEditing((prev) => ({ ...prev, [key]: e.target.value }))}
                        className="w-10 h-8 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={(currentProps[key] as string) || ""}
                        onChange={(e) => setEditing((prev) => ({ ...prev, [key]: e.target.value }))}
                        className="flex-1 bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-500"
                      />
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={(editing[key] !== undefined ? editing[key] : ((activeTemplate.defaultProps as unknown as Record<string, unknown>)[key] as string)) || ""}
                      onChange={(e) => setEditing((prev) => ({ ...prev, [key]: e.target.value }))}
                      className="w-full bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-cyan-500"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-3">
            <p className="text-xs text-purple-300 font-medium mb-1">💡 Sobre este teste</p>
            <p className="text-xs text-white/50 leading-relaxed">
              Preview em tempo real com Remotion. Produção exportaria MP4 via{" "}
              <span className="text-purple-300">@remotion/lambda</span> na AWS.
            </p>
          </div>
        </div>

        {/* Player 9:16 */}
        <div className="flex-1 flex flex-col items-center gap-4">
          <div className="relative" style={{ width: 360, height: 640 }}>
            <Player
              component={activeTemplate.component as React.ComponentType<Record<string, unknown>>}
              inputProps={currentProps as Record<string, unknown>}
              durationInFrames={activeTemplate.durationInFrames}
              fps={30}
              compositionWidth={1080}
              compositionHeight={1920}
              style={{ width: 360, height: 640, borderRadius: 24, overflow: "hidden" }}
              controls
              autoPlay
              loop
            />
          </div>
          <p className="text-xs text-white/30">1080 × 1920 · 30fps · {(activeTemplate.durationInFrames / 30).toFixed(1)}s</p>
        </div>
      </div>
    </main>
  );
}
