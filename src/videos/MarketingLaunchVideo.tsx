import React from "react";
import { AbsoluteFill, Audio, Img, useCurrentFrame, useVideoConfig, staticFile, interpolate, spring } from "remotion";
import { getThemeBackgroundStyle, BRAND_THEMES, BrandThemeId } from "../templates/themes";
import { ParallaxGearField, FloatingEmberParticles, AudioReactiveSpectrum, ThreeDGlassCard } from "../components/MotionPrimitives";

export interface MarketingLaunchProps {
  themeId: BrandThemeId;
  audioSrc: string;
  productName: string;
  version: string;
  badgeText: string;
  act1Headline: string;
  act1Workloads: string[];
  act2Headline: string;
  act2Packs: { name: string; tiers: string[]; tagline: string }[];
  act3Headline: string;
  act3Team: { role: string; name: string; suit: string }[];
  act3ShareUrl: string;
  act3Benchmarks: { label: string; score: number }[];
  act4Headline: string;
  act4Badges: string[];
  act4Caption: string;
}

export const DEFAULT_LAUNCH_BRIEF: MarketingLaunchProps = {
  themeId: "neon-launch",
  audioSrc: "audio/marketing-launch-master.mp3",
  productName: "FreeRouter",
  version: "v2.2",
  badgeText: "NEW FEATURE LAUNCH • FREEROUTER v2.2",
  act1Headline: "Why Force One Model to Do Every Job?",
  act1Workloads: ["Architecture", "UI & UX", "Backend", "Research", "Video"],
  act2Headline: "7 Specialist Activity Packs. One Click.",
  act2Packs: [
    { name: "Research", tiers: ["$0 Free", "API"], tagline: "Deep sweeps for research" },
    { name: "Coding", tiers: ["$0 Free", "API", "Subscription"], tagline: "Ship production code" },
    { name: "UI & UX", tiers: ["API", "Subscription"], tagline: "Design + build screens" },
    { name: "Frontend", tiers: ["$0 Free", "API"], tagline: "React / CSS / Motion" },
    { name: "Backend", tiers: ["API", "Subscription"], tagline: "APIs & services" },
    { name: "Video", tiers: ["$0 Free", "API"], tagline: "Code-as-Video studio" },
    { name: "Illustration", tiers: ["$0 Free", "Subscription"], tagline: "Vector + visuals" },
  ],
  act3Headline: "Share Your LLM Dream Team & Benchmark Proof",
  act3Team: [
    { role: "Strategist", name: "Lead Planner", suit: "Arch" },
    { role: "Builder", name: "Co-Pilot", suit: "Build" },
    { role: "Reviewer", name: "Auditor", suit: "Review" },
    { role: "Speed Sprinter", name: "FastLane", suit: "Speed" },
    { role: "1M Researcher", name: "DeepSeek", suit: "Research" },
  ],
  act3ShareUrl: "github.com/behnker/gc-free-router",
  act3Benchmarks: [
    { label: "FreeRouter v2.2 (Policy + CC-TS)", score: 99.3 },
    { label: "Round-Robin Pool", score: 93.2 },
    { label: "Naive Free-First", score: 83.7 },
    { label: "Static Single-Vendor", score: 74.7 },
  ],
  act4Headline: "Draft Your Dream Team Today — At $0.00",
  act4Badges: ["Gas City", "Cursor", "Aider", "Continue", "OpenCode", "OpenAI SDK"],
  act4Caption: "FreeRouter v2.2 • Dream Teams & 7 Activity Packs",
};

const fadeIn = (frame: number, start: number, dur = 18) =>
  interpolate(frame, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const springIn = (frame: number, start: number, fps: number, delay = 0) =>
  spring({ fps, frame: Math.max(0, frame - start - delay), config: { damping: 14, stiffness: 90 } });

const Badge: React.FC<{ text: string; frame: number; start: number; color: string; border: string }> = ({ text, frame, start, color, border }) => (
  <div style={{
    opacity: fadeIn(frame, start),
    fontFamily: "'Saira', system-ui, sans-serif",
    fontSize: 20, fontWeight: 700, letterSpacing: 4,
    color, border: `1.5px solid ${border}`, borderRadius: 999,
    padding: "10px 26px", background: "rgba(4,8,18,0.66)",
    boxShadow: `0 0 22px ${border}33`,
  }}>{text}</div>
);

const Act1: React.FC<{ frame: number; brief: MarketingLaunchProps }> = ({ frame, brief }) => {
  const t = BRAND_THEMES[brief.themeId];
  const { fps } = useVideoConfig();
  const headlineIn = fadeIn(frame, 10);
  const fanStart = 170;
  const workloads = brief.act1Workloads;
  const overloaded = interpolate(frame, [fanStart, fanStart + 70], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fanned = 1 - overloaded;
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [285, 300], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <div style={{ position: "absolute", top: 70, left: 72 }}>
        <Badge text={brief.badgeText} frame={frame} start={4} color={t.accentPrimary} border={t.accentBorder} />
      </div>
      <h1 style={{
        position: "absolute", top: 165, left: 72, right: 72, margin: 0,
        fontFamily: t.fontDisplay, fontSize: 72, fontWeight: 800, lineHeight: 1.08,
        color: t.textPrimary, opacity: headlineIn, textShadow: "0 4px 34px rgba(0,0,0,0.65)",
      }}>{brief.act1Headline}</h1>
      <div style={{ position: "absolute", top: 330, left: 110, right: 110, bottom: 90, display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
          {workloads.map((w, i) => {
            const sp = springIn(frame, 40 + i * 14, fps);
            const y = interpolate(sp, [0, 1], [40, 0]);
            return (
              <div key={w} style={{ opacity: sp, transform: `translateY(${y}px)` }}>
                <div style={{
                  fontFamily: t.fontLabel, fontSize: 26, fontWeight: 700, color: t.textPrimary,
                  background: t.glassBg, border: `1.5px solid ${t.glassBorder}`, borderRadius: 14,
                  padding: "14px 22px", textAlign: "center",
                }}>{w}</div>
              </div>
            );
          })}
        </div>
        <svg width="380" height="620" viewBox="0 0 380 620" style={{ flexShrink: 0 }}>
          {workloads.map((_, i) => {
            const startY = 40 + i * 125;
            const endX = fanned > 0.5 ? 140 + i * 28 : 195;
            const endY = fanned > 0.5 ? 60 + i * 118 : 310;
            const opacity = interpolate(frame, [fanStart - 10, fanStart + 30], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <line key={i} x1="380" y1={startY} x2={endX} y2={endY} stroke={t.accentTertiary} strokeWidth={3} opacity={opacity} strokeDasharray="6 8" />;
          })}
          <circle cx={195} cy={310} r={irOpen(frame, fanStart)} fill="none" stroke={t.accentSecondary} strokeWidth={4} opacity={0.9} />
          <circle cx={195} cy={310} r={irOpen(frame, fanStart) - 22} fill={t.glassBg} stroke={t.accentBorder} strokeWidth={3} opacity={0.95} />
          <text x={195} y={306} textAnchor="middle" fill={t.textPrimary} fontSize={20} fontWeight={700} fontFamily={t.fontLabel}>ONE</text>
          <text x={195} y={334} textAnchor="middle" fill={t.accentSecondary} fontSize={18} fontWeight={800} fontFamily={t.fontLabel}>MODEL</text>
        </svg>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
          {workloads.map((w, i) => {
            const sp = springIn(frame, fanStart + i * 9, fps);
            const y = interpolate(sp, [0, 1], [40, 0]);
            const active = fanned > 0.4;
            return (
              <div key={w} style={{ opacity: sp * (active ? 1 : 0.25), transform: `translateY(${y}px)` }}>
                <div style={{
                  fontFamily: t.fontLabel, fontSize: 24, fontWeight: 700, color: active ? t.accentPrimary : t.textMuted,
                  background: t.glassBg, border: `1.5px solid ${active ? t.accentBorder : t.glassBorder}`,
                  borderRadius: 14, padding: "14px 22px", textAlign: "center",
                  boxShadow: active ? `0 0 20px ${t.accentPrimary}30` : "none",
                }}>{w} — Specialist</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{
        position: "absolute", bottom: 36, left: 72, right: 72, textAlign: "center",
        fontFamily: t.fontLabel, fontSize: 22, color: t.textMuted, opacity: fadeIn(frame, 250, 20), letterSpacing: 1,
      }}>One model doing every job → overload. Specialist packs → clean decomposition.</div>
    </AbsoluteFill>
  );
};

const irOpen = (frame: number, fanStart: number) => {
  return interpolate(frame, [fanStart, fanStart + 70], [110, 84], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

const Act2: React.FC<{ frame: number; brief: MarketingLaunchProps }> = ({ frame, brief }) => {
  const t = BRAND_THEMES[brief.themeId];
  const { fps } = useVideoConfig();
  const local = frame - 300;
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [300, 315], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * interpolate(frame, [670, 690], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <h2 style={{
        position: "absolute", top: 64, left: 0, right: 0, margin: 0,
        fontFamily: t.fontDisplay, fontSize: 62, fontWeight: 800, textAlign: "center",
        color: t.textPrimary, opacity: fadeIn(frame, 306), textShadow: "0 4px 30px rgba(0,0,0,0.6)",
      }}>{brief.act2Headline}</h2>
      <div style={{ position: "absolute", top: 165, left: 70, right: 70, bottom: 70, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        {brief.act2Packs.map((pack, i) => {
          const sp = springIn(frame, 320 + i * 22, fps);
          return (
            <ThreeDGlassCard key={pack.name} enterFrame={320 + i * 22} themeId={brief.themeId} highlight={i === 0} style={{ gridColumn: i === 6 ? "span 2" : "span 1", opacity: sp }}>
              <div style={{ fontFamily: t.fontDisplay, fontSize: 30, fontWeight: 800, color: t.textPrimary, marginBottom: 6 }}>{String(i + 1).padStart(2, "0")} · {pack.name}</div>
              <div style={{ fontFamily: t.fontMono, fontSize: 15, color: t.textMuted, marginBottom: 12, lineHeight: 1.35 }}>{pack.tagline}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                {pack.tiers.map((tier) => (
                  <span key={tier} style={{
                    fontFamily: t.fontMono, fontSize: 13, fontWeight: 700, letterSpacing: 0.6,
                    color: tier.includes("$0") ? t.accentPrimary : t.accentTertiary,
                    border: `1px solid ${tier.includes("$0") ? t.accentBorder : t.glassBorder}`,
                    borderRadius: 999, padding: "3px 9px",
                  }}>{tier}</span>
                ))}
              </div>
              <div style={{
                fontFamily: t.fontLabel, fontSize: 14, fontWeight: 700, color: t.accentSecondary, letterSpacing: 2,
                borderTop: `1px dashed ${t.glassBorder}`, paddingTop: 8,
              }}>🛡 ZERO-TRAIN SHIELD</div>
            </ThreeDGlassCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Act3: React.FC<{ frame: number; brief: MarketingLaunchProps }> = ({ frame, brief }) => {
  const t = BRAND_THEMES[brief.themeId];
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [690, 705], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * interpolate(frame, [1020, 1050], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <h2 style={{
        position: "absolute", top: 46, left: 70, right: 70, margin: 0,
        fontFamily: t.fontDisplay, fontSize: 46, fontWeight: 800, color: t.textPrimary,
        opacity: fadeIn(frame, 696), lineHeight: 1.12, textShadow: "0 4px 30px rgba(0,0,0,0.6)", textAlign: "center",
      }}>{brief.act3Headline}</h2>
      <div style={{ position: "absolute", top: 150, left: 58, width: 640, bottom: 50 }}>
        <ThreeDGlassCard enterFrame={700} themeId={brief.themeId} highlight style={{ height: "100%", boxShadow: `0 0 46px ${t.accentPrimary}30, 0 24px 52px rgba(0,0,0,0.5)`, border: `2px solid ${t.accentPrimary}` }}>
          <div style={{ fontFamily: t.fontMono, fontSize: 15, letterSpacing: 5, color: t.accentSecondary, marginBottom: 10 }}>DREAM TEAM CARD</div>
          <div style={{ fontFamily: t.fontDisplay, fontSize: 30, fontWeight: 800, color: t.textPrimary, marginBottom: 6 }}>{brief.productName} {brief.version}</div>
          <div style={{ fontFamily: t.fontLabel, fontSize: 19, fontWeight: 700, color: t.textMuted, marginBottom: 16 }}>5-Slot Steampunk-Glassmorphic Roster</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {brief.act3Team.map((m, i) => {
              const sp = springIn(frame, 720 + i * 12, fps);
              return (
                <div key={m.role} style={{ opacity: sp, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${t.glassBorder}`, paddingBottom: 9 }}>
                  <div>
                    <div style={{ fontFamily: t.fontLabel, fontSize: 22, fontWeight: 800, color: t.textPrimary }}>{m.role}</div>
                    <div style={{ fontFamily: t.fontMono, fontSize: 13, color: t.textMuted }}>{m.name} • {m.suit}</div>
                  </div>
                  <div style={{ fontFamily: t.fontMono, fontSize: 13, color: t.accentPrimary, letterSpacing: 2 }}>SLOT {i + 1}</div>
                </div>
              );
            })}
          </div>
          <div style={{
            marginTop: 16, fontFamily: t.fontMono, fontSize: 16, fontWeight: 700, color: t.accentTertiary,
            background: "rgba(0,0,0,0.45)", border: `1px solid ${t.glassBorder}`, borderRadius: 999,
            padding: "10px 18px", textAlign: "center", letterSpacing: 1,
            boxShadow: `0 0 18px ${t.accentTertiary}22`,
          }}>🔗 {brief.act3ShareUrl}</div>
        </ThreeDGlassCard>
      </div>
      <div style={{ position: "absolute", top: 150, right: 58, width: 800, bottom: 50, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{
          fontFamily: t.fontMono, fontSize: 15, letterSpacing: 4, color: t.accentPrimary,
          opacity: fadeIn(frame, 730),
        }}>BENCHMARK PROOF</div>
        {brief.act3Benchmarks.map((b, i) => {
          const sp = springIn(frame, 750 + i * 14, fps);
          return (
            <div key={b.label} style={{ opacity: sp }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: t.fontLabel, fontSize: 18, color: t.textPrimary, marginBottom: 6 }}>
                <span>{b.label}</span>
                <span style={{ fontFamily: t.fontMono, color: i === 0 ? t.accentPrimary : t.textMuted }}>{b.score.toFixed(1)}%</span>
              </div>
              <div style={{ height: 18, borderRadius: 99, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${b.score * sp}%`, borderRadius: 99,
                  background: i === 0 ? `linear-gradient(90deg, ${t.accentPrimary}, ${t.accentSecondary})` : `linear-gradient(90deg, ${t.accentSecondary}88, ${t.textMuted}66)`,
                  boxShadow: i === 0 ? `0 0 18px ${t.accentPrimary}66` : "none",
                }} />
              </div>
            </div>
          );
        })}
        <Img
          src={staticFile("brand/freerouter-v2-cockpit.jpg")}
          style={{
            flex: 1, objectFit: "cover", borderRadius: 18, border: `1.5px solid ${t.accentBorder}`,
            opacity: fadeIn(frame, 900), boxShadow: `0 0 26px ${t.accentPrimary}22, 0 18px 40px rgba(0,0,0,0.5)`,
            marginTop: 6,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const Act4: React.FC<{ frame: number; brief: MarketingLaunchProps }> = ({ frame, brief }) => {
  const t = BRAND_THEMES[brief.themeId];
  const { fps } = useVideoConfig();
  const local = frame - 1050;
  const progress = interpolate(frame, [1050, 1350], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [1050, 1065], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <h2 style={{
        position: "absolute", top: 90, left: 0, right: 0, margin: 0,
        fontFamily: t.fontDisplay, fontSize: 66, fontWeight: 800, textAlign: "center",
        color: t.textPrimary, opacity: fadeIn(frame, 1056), textShadow: "0 6px 34px rgba(0,0,0,0.65)",
      }}>{brief.act4Headline}</h2>
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", padding: "0 80px" }}>
        {brief.act4Badges.map((b, i) => {
          const sp = springIn(frame, 1080 + i * 10, fps);
          return (
            <div key={b} style={{
              opacity: sp, transform: `translateY(${interpolate(sp, [0, 1], [26, 0])}px)`,
              fontFamily: t.fontLabel, fontSize: 22, fontWeight: 700, letterSpacing: 2,
              color: t.textPrimary, border: `1.5px solid ${t.accentBorder}`, borderRadius: 999,
              padding: "10px 24px", background: t.glassBg, boxShadow: `0 0 16px ${t.accentPrimary}22`,
            }}>{b}</div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 350, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <AudioReactiveSpectrum audioSrc={brief.audioSrc} themeId={brief.themeId} bars={36} height={68} />
      </div>
      <div style={{ position: "absolute", top: 460, left: 0, right: 0, textAlign: "center", fontFamily: t.fontMono, fontSize: 18, letterSpacing: 4, color: t.textMuted, opacity: fadeIn(frame, 1100) }}>
        {brief.act4Caption}
      </div>
      <div style={{ position: "absolute", bottom: 64, left: 180, right: 180, height: 8, borderRadius: 99, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${progress * 100}%`, borderRadius: 99,
          background: `linear-gradient(90deg, ${t.accentPrimary}, ${t.accentSecondary})`,
          boxShadow: `0 0 14px ${t.accentPrimary}`,
        }} />
      </div>
    </AbsoluteFill>
  );
};

export const MarketingLaunchVideo: React.FC<Partial<MarketingLaunchProps>> = (props) => {
  const brief = { ...DEFAULT_LAUNCH_BRIEF, ...props };
  const t = BRAND_THEMES[brief.themeId];
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={getThemeBackgroundStyle(brief.themeId)}>
      <ParallaxGearField themeId={brief.themeId} opacity={0.16} />
      <FloatingEmberParticles count={28} color={t.accentSecondary} speed={0.8} />
      <Act1 frame={frame} brief={brief} />
      <Act2 frame={frame} brief={brief} />
      <Act3 frame={frame} brief={brief} />
      <Act4 frame={frame} brief={brief} />
      <Audio src={staticFile(brief.audioSrc)} />
    </AbsoluteFill>
  );
};
