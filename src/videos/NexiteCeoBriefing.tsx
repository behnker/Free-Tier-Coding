import React from "react";
import { AbsoluteFill, Audio, Img, useCurrentFrame, useVideoConfig, staticFile, interpolate } from "remotion";
import { BRAND_THEMES, getThemeBackgroundStyle } from "../templates/themes";
import { ParallaxGearField, FloatingEmberParticles, AudioReactiveSpectrum, ThreeDGlassCard } from "../components/MotionPrimitives";

const THEME = "executive-minimal" as const;
const T = BRAND_THEMES[THEME];

const fadeIn = (frame: number, start: number, dur = 22) =>
  interpolate(frame, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const ActTag: React.FC<{ text: string; frame: number; start: number }> = ({ text, frame, start }) => (
  <div style={{
    position: "absolute", top: 50, left: 72, opacity: fadeIn(frame, start),
    fontFamily: T.fontMono, fontSize: 20, letterSpacing: 6, color: T.accentPrimary,
    border: `1px solid ${T.accentBorder}`, borderRadius: 999, padding: "10px 26px",
    background: "rgba(8,13,22,0.7)",
  }}>{text}</div>
);

const Badge: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ opacity: fadeIn(frame, 6), display: "flex", justifyContent: "center", marginBottom: 26 }}>
    <div style={{
      fontFamily: T.fontMono, fontSize: 20, letterSpacing: 6, color: T.accentPrimary,
      border: `1px solid ${T.accentBorder}`, borderRadius: 999, padding: "12px 30px",
      background: "rgba(228,193,118,0.08)",
    }}>EXECUTIVE BRIEFING • PREPARED FOR NEXITE.IO</div>
  </div>
);

const Act1: React.FC<{ frame: number }> = ({ frame }) => {
  const arrowProg = interpolate(frame, [70, 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.12);
  return (
    <AbsoluteFill style={{ opacity: 1 }}>
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center" }}>
        <Badge frame={frame} />
        <h1 style={{
          fontSize: 62, fontWeight: 800, lineHeight: 1.18, margin: "0 auto", maxWidth: 1500,
          color: T.textPrimary, opacity: fadeIn(frame, 28), textShadow: "0 4px 34px rgba(0,0,0,0.65)",
        }}>From Blind Shelves to Live Funnel Signal —<br />Now for Software Delivery</h1>
      </div>
      <div style={{ position: "absolute", top: 470, left: 72, right: 72, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
        <ThreeDGlassCard themeId={THEME} enterFrame={40} style={{ flex: 1, opacity: 1 }}>
          <div style={{ fontFamily: T.fontMono, fontSize: 17, letterSpacing: 4, color: T.accentTertiary, marginBottom: 14 }}>NEXITE.IO</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: T.textPrimary, marginBottom: 16 }}>Nexite Retail Intelligence</div>
          <div style={{ fontSize: 21, color: T.textMuted, lineHeight: 1.55 }}>• Continuous item-level visibility<br />• Real-time store funnel signal<br />• Automated conversion</div>
        </ThreeDGlassCard>
        <div style={{
          width: 150, height: 8, background: `linear-gradient(90deg, ${T.accentPrimary}, ${T.accentSecondary})`,
          borderRadius: 99, opacity: arrowProg * pulse, transform: `scaleX(${arrowProg})`,
          transformOrigin: "left center", boxShadow: `0 0 26px ${T.accentPrimary}aa`,
        }} />
        <ThreeDGlassCard themeId={THEME} enterFrame={80} highlight style={{ flex: 1 }}>
          <div style={{ fontFamily: T.fontMono, fontSize: 17, letterSpacing: 4, color: T.accentTertiary, marginBottom: 14 }}>GAS CITY</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: T.textPrimary, marginBottom: 16 }}>Gas City Engineering Intelligence</div>
          <div style={{ fontSize: 21, color: T.textMuted, lineHeight: 1.55 }}>• Continuous feature-level visibility<br />• Auditable delivery ledger<br />• Autonomous execution</div>
        </ThreeDGlassCard>
      </div>
    </AbsoluteFill>
  );
};

const Act2: React.FC<{ frame: number }> = ({ frame }) => {
  const cards = [
    { title: "Lone AI Coding Agents", sub: "Context Amnesia", body: "Helpful inside one chat window, forgets architecture across repositories, requires constant human prompting.", highlight: false },
    { title: "Rigid Workflow Orchestrators", sub: "Brittle Pipelines", body: "Linear scripts stall whenever real-world systems hit unexpected edge cases or test failures.", highlight: false },
    { title: "The Gas City Approach", sub: "An Accountable Engineering Organization", body: "Persistent ticket ledger, strategic coordinator, parallel sandboxed builders, automated health & quality gates.", highlight: true },
  ];
  return (
    <AbsoluteFill>
      <ActTag text="ACT 2 // HOW IT DIFFERS" frame={frame} start={478} />
      <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center" }}>
        <h2 style={{ fontSize: 54, fontWeight: 800, margin: 0, color: T.textPrimary, opacity: fadeIn(frame, 495) }}>Beyond Lone Chat Assistants &amp; Fragile Scripts</h2>
      </div>
      <div style={{ position: "absolute", top: 300, left: 72, right: 72, display: "flex", gap: 30, justifyContent: "space-between" }}>
        {cards.map((c, i) => (
          <ThreeDGlassCard key={i} themeId={THEME} enterFrame={530 + i * 60} highlight={c.highlight} style={{ flex: 1, minHeight: 560 }}>
            <div style={{ fontFamily: T.fontMono, fontSize: 16, letterSpacing: 3, color: c.highlight ? T.accentPrimary : T.accentTertiary, marginBottom: 18 }}>0{i + 1}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: T.textPrimary, marginBottom: 10, lineHeight: 1.25 }}>{c.title}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: c.highlight ? T.accentPrimary : T.accentSecondary, marginBottom: 20 }}>{c.sub}</div>
            <div style={{ fontSize: 19, color: T.textMuted, lineHeight: 1.55 }}>{c.body}</div>
          </ThreeDGlassCard>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Act3: React.FC<{ frame: number }> = ({ frame }) => {
  const steps = [
    { n: "1", title: "Align on Outcomes", body: "Leaders set product goals & flag key decisions for human review." },
    { n: "2", title: "Coordinate Across Repos", body: "Strategic coordinator decomposes work into tracked tickets." },
    { n: "3", title: "Build in Parallel Sandboxes", body: "Autonomous workers code simultaneously without conflicts." },
    { n: "4", title: "Merge Only Verified Code", body: "Automated patrol & test gates ensure every PR is review-ready." },
  ];
  const beamX = interpolate(frame, [1120, 1560], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ActTag text="ACT 3 // DAY-TO-DAY" frame={frame} start={1093} />
      <div style={{ position: "absolute", top: 164, left: 0, right: 0, textAlign: "center" }}>
        <h2 style={{ fontSize: 50, fontWeight: 800, margin: 0, color: T.textPrimary, opacity: fadeIn(frame, 1110) }}>How Product &amp; Engineering Teams Work With Gas City</h2>
      </div>
      <div style={{ position: "absolute", top: 300, left: 72, right: 72 }}>
        <div style={{ position: "relative", height: 10, background: "rgba(226,232,240,0.10)", borderRadius: 99, marginBottom: 42 }}>
          <div style={{ position: "absolute", top: 0, left: 0, height: "100%", width: `${beamX}%`, background: `linear-gradient(90deg, ${T.accentPrimary}, ${T.accentSecondary})`, borderRadius: 99, boxShadow: `0 0 18px ${T.accentPrimary}88` }} />
        </div>
        <div style={{ display: "flex", gap: 22, justifyContent: "space-between" }}>
          {steps.map((s, i) => (
            <ThreeDGlassCard key={i} themeId={THEME} enterFrame={1140 + i * 90} style={{ flex: 1, minHeight: 300 }}>
              <div style={{ fontFamily: T.fontMono, fontSize: 22, fontWeight: 700, color: T.accentPrimary, marginBottom: 14 }}>{s.n}.</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: T.textPrimary, marginBottom: 14, lineHeight: 1.3 }}>{s.title}</div>
              <div style={{ fontSize: 18, color: T.textMuted, lineHeight: 1.5 }}>{s.body}</div>
            </ThreeDGlassCard>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 660, right: 72, width: 560, opacity: fadeIn(frame, 1280, 30) }}>
        <div style={{ borderRadius: 18, padding: 10, background: "rgba(16,26,42,0.84)", border: `1.5px solid ${T.accentBorder}`, boxShadow: `0 18px 46px rgba(0,0,0,0.5)` }}>
          <Img src={staticFile("brand/tutor-v3-ui.jpg")} style={{ width: "100%", borderRadius: 12, display: "block" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Act4: React.FC<{ frame: number }> = ({ frame }) => {
  const outcomes = [
    { title: "Overnight Multi-Repo Shipping", body: "Wake up to tested pull requests across services" },
    { title: "100% Auditable Work Ledger", body: "Full traceability of every task, test, and model decision" },
    { title: "Zero-Train IP Privacy", body: "Proprietary code & algorithms never train external AI providers" },
    { title: "Disciplined Cost Control", body: "Blend enterprise tiers with $0.00 verified worker capacity" },
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", paddingTop: 90 }}>
      <ActTag text="ACT 4 // OUTCOMES" frame={frame} start={1633} />
      <div style={{ position: "absolute", top: 165, left: 0, right: 0, textAlign: "center" }}>
        <h2 style={{ fontSize: 64, fontWeight: 800, margin: 0, color: T.textPrimary, opacity: fadeIn(frame, 1650) }}>Predictable Velocity. Complete Governance.</h2>
      </div>
      <div style={{ position: "absolute", top: 285, left: 72, right: 72, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {outcomes.map((o, i) => (
          <ThreeDGlassCard key={i} themeId={THEME} enterFrame={1690 + i * 50} style={{ minHeight: 170 }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: T.accentPrimary, marginBottom: 10 }}>{o.title}</div>
            <div style={{ fontSize: 21, color: T.textMuted, lineHeight: 1.5 }}>{o.body}</div>
          </ThreeDGlassCard>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 18, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{
          fontFamily: T.fontLabel, fontSize: 26, fontWeight: 700, color: T.textPrimary,
          background: "rgba(8,13,22,0.8)", border: `1px solid ${T.glassBorder}`, borderRadius: 999,
          padding: "12px 30px", opacity: fadeIn(frame, 1780),
        }}>Outcome: a governed engineering organization that ships nightly — not a chat window.</div>
        <AudioReactiveSpectrum audioSrc="audio/nexite-ceo-master.mp3" themeId={THEME} bars={32} height={56} />
        <div style={{ width: 1400, height: 6, background: "rgba(226,232,240,0.12)", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(frame / 2100) * 100}%`, background: `linear-gradient(90deg, ${T.accentPrimary}, ${T.accentSecondary})`, borderRadius: 99 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CAPTIONS: { from: number; to: number; text: string }[] = [
  { from: 0, to: 465, text: "Nexite made the shelf visible. Gas City makes the software deliverable." },
  { from: 465, to: 1080, text: "Not another chat window. An accountable engineering organization." },
  { from: 1080, to: 1620, text: "Align, coordinate, build, merge — verified." },
  { from: 1620, to: 2100, text: "Overnight shipping. Auditable. Private. Cost-controlled." },
];

export const NexiteCeoBriefing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeCaption = CAPTIONS.find((c) => frame >= c.from && frame < c.to);
  void fps;
  return (
    <AbsoluteFill style={getThemeBackgroundStyle(THEME)}>
      <Audio src={staticFile("audio/nexite-ceo-master.mp3")} />
      <ParallaxGearField themeId={THEME} opacity={0.16} />
      <FloatingEmberParticles count={28} color={T.accentPrimary} speed={0.7} />
      {frame < 465 && <Act1 frame={frame} />}
      {frame >= 465 && frame < 1080 && <Act2 frame={frame} />}
      {frame >= 1080 && frame < 1620 && <Act3 frame={frame} />}
      {frame >= 1620 && <Act4 frame={frame} />}
      {activeCaption && (
        <div style={{
          position: "absolute", bottom: 118, left: 0, right: 0, display: "flex", justifyContent: "center",
          opacity: interpolate(frame, [activeCaption.from, activeCaption.from + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          pointerEvents: "none",
        }}>
          <div style={{ fontFamily: T.fontLabel, fontSize: 26, fontWeight: 700, color: T.textPrimary, background: "rgba(3,6,12,0.78)", border: `1px solid ${T.glassBorder}`, borderRadius: 14, padding: "10px 30px", letterSpacing: 0.6, textAlign: "center", maxWidth: 1500 }}>{activeCaption.text}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
