import React from "react";
import { AbsoluteFill, Audio, Img, useCurrentFrame, useVideoConfig, staticFile, interpolate, spring } from "remotion";
import { GC_TOKENS, blueprintBackgroundStyle, glassPanelStyle, goldGlassPanelStyle } from "../theme";
import { ParallaxGearField, FloatingEmberParticles, AudioReactiveSpectrum, ThreeDGlassCard } from "../components/MotionPrimitives";

const GOLD = GC_TOKENS.gold300;
const GOLD400 = GC_TOKENS.gold400;

const fadeIn = (frame: number, start: number, dur = 20) =>
  interpolate(frame, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const ActTag: React.FC<{ text: string; frame: number; start: number }> = ({ text, frame, start }) => (
  <div style={{
    position: "absolute", top: 56, left: 72, opacity: fadeIn(frame, start),
    fontFamily: GC_TOKENS.fontMono, fontSize: 22, letterSpacing: 6, color: GC_TOKENS.gold400,
    border: `1px solid ${GC_TOKENS.goldBorder}`, borderRadius: 999, padding: "10px 26px",
    background: "rgba(12,22,38,0.7)",
  }}>{text}</div>
);

const CaptionStrip: React.FC<{ frame: number; captions: { from: number; to: number; text: string }[] }> = ({ frame, captions }) => {
  const active = captions.find((c) => frame >= c.from && frame < c.to);
  if (!active) return null;
  const opacity = interpolate(frame, [active.from, active.from + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute", bottom: 34, left: 0, right: 0, display: "flex", justifyContent: "center",
      opacity, pointerEvents: "none",
    }}>
      <div style={{
        fontFamily: GC_TOKENS.fontLabel, fontSize: 30, fontWeight: 700, color: GC_TOKENS.textPrimary,
        background: "rgba(3,6,12,0.78)", border: `1px solid ${GC_TOKENS.glassBorder}`,
        borderRadius: 14, padding: "12px 34px", letterSpacing: 0.6, textAlign: "center", maxWidth: 1500,
      }}>{active.text}</div>
    </div>
  );
};

const Gauge: React.FC<{ frame: number; start: number }> = ({ frame, start }) => {
  const angle = interpolate(frame, [start, start + 90], [-110, 110], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "relative", width: 260, height: 170, margin: "0 auto" }}>
      <svg width="260" height="170" viewBox="0 0 260 170">
        <path d="M 20 160 A 110 110 0 0 1 240 160" fill="none" stroke="rgba(215,179,93,0.35)" strokeWidth="12" strokeLinecap="round" />
        <path d="M 20 160 A 110 110 0 0 1 240 160" fill="none" stroke={GOLD} strokeWidth="12" strokeLinecap="round"
          strokeDasharray="345" strokeDashoffset={345 - 345 * interpolate(angle, [-110, 110], [0, 1])} />
        {Array.from({ length: 11 }).map((_, i) => {
          const a = (-110 + i * 22) * (Math.PI / 180);
          const x1 = 130 + Math.sin(a) * 88, y1 = 160 - Math.cos(a) * 88;
          const x2 = 130 + Math.sin(a) * 100, y2 = 160 - Math.cos(a) * 100;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GOLD400} strokeWidth={i === 5 ? 4 : 2} />;
        })}
        <g transform={`rotate(${angle} 130 160)`}>
          <line x1="130" y1="160" x2="130" y2="60" stroke={GC_TOKENS.textPrimary} strokeWidth="6" strokeLinecap="round" />
          <circle cx="130" cy="160" r="14" fill={GOLD400} stroke={GOLD} strokeWidth="3" />
        </g>
      </svg>
      <div style={{ position: "absolute", bottom: -6, left: 0, right: 0, textAlign: "center",
        fontFamily: GC_TOKENS.fontMono, fontSize: 40, fontWeight: 700, color: GC_TOKENS.emeraldBright }}>
        $0.00 <span style={{ fontSize: 20, color: GC_TOKENS.textMuted }}>/ DAY</span>
      </div>
    </div>
  );
};

const Act1: React.FC<{ frame: number }> = ({ frame }) => {
  const opacity = fadeIn(frame, 0);
  const problems = [
    "1. Uncapped Multi-Agent API Spend & Subscription Weekly Caps",
    "2. Single-Vendor 429 Rate Limits Stalling Your Rigs",
    "3. Free Tiers Quietly Training on Proprietary Code",
  ];
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle, opacity }}>
      <ActTag text="ACT 1 // THE PROBLEM SOLVED" frame={frame} start={4} />
      <div style={{ position: "absolute", top: 120, left: 72, right: 72 }}>
        <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 20, color: GC_TOKENS.emeraldBright, letterSpacing: 4, marginBottom: 14, opacity: fadeIn(frame, 10) }}>
          GC-FREE-ROUTER v2.2 • LOCAL :4010 DISPATCH COCKPIT
        </div>
        <h1 style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.18, margin: 0, color: GC_TOKENS.textPrimary, opacity: fadeIn(frame, 18), textShadow: "0 4px 30px rgba(0,0,0,0.6)" }}>
          Run Gas City Around the Clock —<br />
          <span style={{ color: GOLD }}>Zero Surprise Bills, Zero Data Training</span>
        </h1>
      </div>
      <div style={{ position: "absolute", top: 330, right: 90, opacity: fadeIn(frame, 30) }}>
        <Gauge frame={frame} start={30} />
      </div>
      <div style={{ position: "absolute", bottom: 170, left: 72, right: 380, display: "flex", gap: 22, alignItems: "flex-end" }}>
        {problems.map((p, i) => (
          <ThreeDGlassCard key={p} enterFrame={40 + i * 22} style={{
            flex: 1, opacity: fadeIn(frame, 40 + i * 22), transform: `translateY(${(1 - fadeIn(frame, 40 + i * 22)) * 40}px)`,
            ...glassPanelStyle, padding: "26px 22px", borderTop: `4px solid ${i === 0 ? GC_TOKENS.crimson : i === 1 ? GC_TOKENS.gold400 : GC_TOKENS.emerald}`,
          }}>
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.35, color: GC_TOKENS.textPrimary }}>{p}</div>
            <div style={{ marginTop: 14, fontFamily: GC_TOKENS.fontMono, fontSize: 17, color: GC_TOKENS.emeraldBright }}>→ SOLVED</div>
          </ThreeDGlassCard>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const providers = [
  { name: "NVIDIA NIM", model: "Inkling 2 Mini", meta: "244 tok/s • 8/8 Tests • $0.00 Zero-Train" },
  { name: "NVIDIA NIM", model: "Nemotron 3 Ultra 550B", meta: "8/8 Tests • $0.00 Zero-Train" },
  { name: "Groq LPU", model: "GPT-OSS 120B", meta: "333 tok/s • 52 ms CF AI Gateway Cache Hit • $0.00" },
  { name: "Cloudflare Workers AI", model: "DeepSeek V4.1 & GLM 5.3", meta: "9,500-Neuron Cap • $0.00" },
  { name: "Google AI Studio", model: "Gemini 3.5 Flash", meta: "1M Context • 8/8 Tests • $0.00" },
];

const Act2: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 330;
  // failover pulse: frame 330+520=850..890
  const failing = local > 520 && local < 560;
  const failover = local >= 545 && local < 600 ? 1 : 0;
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle }}>
      <ActTag text="ACT 2 // THE 11-PROVIDER $0.00 WATERFALL" frame={local} start={0} />
      <div style={{ position: "absolute", top: 128, left: 64, right: 64, display: "flex", gap: 34 }}>
        <div style={{ width: 760, ...goldGlassPanelStyle, padding: 0, overflow: "hidden" }}>
          <Img src={staticFile("brand/freerouter-v2-cockpit.jpg")} style={{ width: "100%", height: 560, objectFit: "cover" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 26px", background: "linear-gradient(transparent, rgba(3,6,12,0.92))" }}>
            <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 18, color: GC_TOKENS.gold400, letterSpacing: 3 }}>LIVE ROUTING</div>
            <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 26, color: GC_TOKENS.emeraldBright, marginTop: 6 }}>http://127.0.0.1:4010/v1</div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          {providers.map((p, i) => {
            const start = 20 + i * 40;
            const o = fadeIn(local, start);
            const isFailing = failing && i === 2;
            const isNext = failover && i === 3;
            return (
              <div key={i} style={{
                ...glassPanelStyle, padding: "16px 22px", opacity: o,
                borderColor: isFailing ? GC_TOKENS.crimson : isNext ? GC_TOKENS.emerald : GC_TOKENS.glassBorder,
                boxShadow: isFailing ? "0 0 26px rgba(224,108,117,0.45)" : isNext ? "0 0 26px rgba(130,224,170,0.4)" : glassPanelStyle.boxShadow,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: GC_TOKENS.fontLabel, fontSize: 21, fontWeight: 800, color: isFailing ? GC_TOKENS.crimson : GC_TOKENS.gold300 }}>
                    {p.name} <span style={{ color: GC_TOKENS.textMuted, fontWeight: 600 }}>• {p.model}</span>
                  </div>
                  {isFailing && <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 18, color: GC_TOKENS.crimson, fontWeight: 700 }}>429 RATE LIMIT!</div>}
                  {isNext && <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 18, color: GC_TOKENS.emeraldBright, fontWeight: 700 }}>FAILOVER &lt; 300 ms ✓</div>}
                </div>
                <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 17, color: GC_TOKENS.textMuted, marginTop: 6 }}>{p.meta}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Act3: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 900;
  const pillars = [
    { title: "Critical (τ=0) Quality Gate", body: "Refuses silent downgrades to small models on Mayor & Refinery architecture work", color: GC_TOKENS.gold400 },
    { title: "Zero-Train Privacy Shield", body: "gc-free-private automatically blocks free tiers that log or train on prompts", color: GC_TOKENS.emerald },
    { title: "Live In-Flight & Per-Project Audit Trail", body: "Tracks active calls, CLI subscriptions (agy, claude, codex), and strict $0.00 lock", color: GC_TOKENS.cyan },
  ];
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle }}>
      <ActTag text="ACT 3 // GOVERNANCE GATES & KEY BENEFITS" frame={local} start={0} />
      <div style={{ position: "absolute", top: 140, left: 64, right: 64, display: "flex", gap: 40, alignItems: "center" }}>
        <div style={{ width: 680, ...goldGlassPanelStyle, padding: 0, overflow: "hidden", opacity: fadeIn(local, 10) }}>
          <Img src={staticFile("brand/bead-quality-gate.webp")} style={{ width: "100%", height: 560, objectFit: "cover" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 26px", background: "linear-gradient(transparent, rgba(3,6,12,0.94))" }}>
            <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 19, color: GC_TOKENS.gold400, letterSpacing: 3 }}>BEAD-QUALITY-GATE</div>
            <div style={{ fontFamily: GC_TOKENS.fontMono, fontSize: 24, color: GC_TOKENS.emeraldBright, marginTop: 6 }}>τ=0 • VERIFIED</div>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          {pillars.map((p, i) => (
            <ThreeDGlassCard key={p.title} enterFrame={20 + i * 26} highlight style={{ ...goldGlassPanelStyle, padding: "24px 28px", opacity: fadeIn(local, 20 + i * 26), borderLeft: `6px solid ${p.color}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 14, height: 14, borderRadius: "50%", background: p.color, boxShadow: `0 0 12px ${p.color}` }} />
                <div style={{ fontSize: 26, fontWeight: 800, color: GC_TOKENS.textPrimary }}>{p.title}</div>
              </div>
              <div style={{ marginTop: 10, fontSize: 21, lineHeight: 1.4, color: GC_TOKENS.textMuted }}>{p.body}</div>
            </ThreeDGlassCard>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Act4: React.FC<{ frame: number }> = ({ frame }) => {
  const local = frame - 1440;
  const fadeOut = interpolate(local, [350, 390], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lines = [
    "gc import add https://github.com/behnker/gc-free-router",
    "freerouter add-key nvidia   &&   freerouter set-budget 0",
    "Cockpit: http://127.0.0.1:4010/  •  Repo: github.com/behnker/gc-free-router",
  ];
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle, opacity: fadeOut, alignItems: "center", justifyContent: "center" }}>
      <ActTag text="ACT 4 // HOW TO GET STARTED" frame={local} start={0} />
      <ThreeDGlassCard enterFrame={10} highlight style={{ ...goldGlassPanelStyle, width: 1300, padding: 0, overflow: "hidden", opacity: fadeIn(local, 10) }}>
        <div style={{ background: "rgba(3,6,12,0.9)", padding: "14px 22px", borderBottom: `1px solid ${GC_TOKENS.glassBorder}`, display: "flex", gap: 10 }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: GC_TOKENS.crimson }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: GC_TOKENS.gold400 }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: GC_TOKENS.emerald }} />
          <div style={{ marginLeft: "auto", fontFamily: GC_TOKENS.fontMono, fontSize: 16, color: GC_TOKENS.textMuted }}>~/freerouter — zsh</div>
        </div>
        <div style={{ padding: "34px 40px", fontFamily: GC_TOKENS.fontMono, fontSize: 27, lineHeight: 2.0, color: GC_TOKENS.textPrimary }}>
          {lines.map((l, i) => (
            <div key={l} style={{ opacity: fadeIn(local, 16 + i * 28) }}>
              <span style={{ color: GC_TOKENS.emeraldBright, marginRight: 18 }}>$</span>{l}
            </div>
          ))}
        </div>
      </ThreeDGlassCard>
      <div style={{ marginTop: 46, fontFamily: GC_TOKENS.fontMono, fontSize: 20, color: GC_TOKENS.textMuted, letterSpacing: 3, opacity: fadeIn(local, 110) }}>
        ZERO SURPRISE BILLS • ZERO DATA TRAINING • $0.00 LIMIT
      </div>
    </AbsoluteFill>
  );
};

const captions = [
  { from: 0, to: 110, text: "Free tiers that train on your code? No more." },
  { from: 110, to: 330, text: "Three problems — solved at the gateway." },
  { from: 330, to: 520, text: "An 11-provider waterfall at $0.00 per day." },
  { from: 520, to: 610, text: "A 429? Fail over in under 300 milliseconds." },
  { from: 610, to: 900, text: "Real verified speeds, not marketing numbers." },
  { from: 900, to: 1150, text: "τ=0 quality gate refuses silent downgrades." },
  { from: 1150, to: 1440, text: "Zero-train shield + live audit trail." },
  { from: 1440, to: 1750, text: "Install it — two commands, $0.00 lock." },
];

export const FreeRouterExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: GC_TOKENS.navy900 }}>
      <Audio src={staticFile("audio/freerouter-master.mp3")} />
      <ParallaxGearField themeId="steampunk-glass" opacity={0.18} />
      <FloatingEmberParticles count={30} color="#f2d995" speed={0.85} />
      <div style={{ position: "absolute", right: 72, bottom: 48 }}>
        <AudioReactiveSpectrum audioSrc="audio/freerouter-master.mp3" bars={28} height={46} />
      </div>
      {frame < 330 && <Act1 frame={frame} />}
      {frame >= 330 && frame < 900 && <Act2 frame={frame} />}
      {frame >= 900 && frame < 1440 && <Act3 frame={frame} />}
      {frame >= 1440 && <Act4 frame={frame} />}
      <CaptionStrip frame={frame} captions={captions} />
    </AbsoluteFill>
  );
};
