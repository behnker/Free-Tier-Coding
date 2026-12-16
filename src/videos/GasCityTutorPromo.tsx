import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { GC_TOKENS, blueprintBackgroundStyle, glassPanelStyle, goldGlassPanelStyle } from "../theme";
import { ParallaxGearField, FloatingEmberParticles, AudioReactiveSpectrum, ThreeDGlassCard } from "../components/MotionPrimitives";

const GOLD = GC_TOKENS.gold300;
const GOLD_DEEP = GC_TOKENS.gold400;
const EMERALD = GC_TOKENS.emerald;
const EMERALD_BRIGHT = GC_TOKENS.emeraldBright;

const Captions: { start: number; end: number; text: string }[] = [
  { start: 0, end: 300, text: "Multi-agent engineering, made understandable" },
  { start: 300, end: 780, text: "Bead in. Polecat out. Refinery merges." },
  { start: 780, end: 1230, text: "Beginner UX. $0.00. Ready to learn." },
  { start: 1230, end: 1620, text: "Gas City Tutor v3.1 — start your first mission" },
];

const CaptionStrip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const active = Captions.find((c) => frame >= c.start && frame < c.end);
  if (!active) return null;
  const local = frame - active.start;
  const op = interpolate(local, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 56,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: op,
      }}
    >
      <div
        style={{
          background: "rgba(5, 9, 18, 0.82)",
          border: `1px solid ${GC_TOKENS.glassBorder}`,
          borderRadius: 999,
          padding: "14px 42px",
          color: GC_TOKENS.textPrimary,
          fontFamily: GC_TOKENS.fontLabel,
          fontSize: 26,
          letterSpacing: 2,
          textTransform: "uppercase",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames], [0, 100], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 8,
        background: "rgba(206, 215, 226, 0.12)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: `linear-gradient(90deg, ${GOLD_DEEP}, ${GOLD})`,
          boxShadow: `0 0 18px rgba(242, 217, 149, 0.55)`,
        }}
      />
    </div>
  );
};

const Gear: React.FC<{ size: number; rotation: number; opacity?: number }> = ({ size, rotation, opacity = 1 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    style={{ transform: `rotate(${rotation}deg)`, opacity }}
  >
    <g fill="none" stroke={GOLD_DEEP} strokeWidth={10}>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.cos(a) * 72;
        const y1 = 100 + Math.sin(a) * 72;
        const x2 = 100 + Math.cos(a) * 92;
        const y2 = 100 + Math.sin(a) * 92;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" />;
      })}
      <circle cx={100} cy={100} r={62} strokeWidth={14} />
      <circle cx={100} cy={100} r={30} strokeWidth={8} stroke={GOLD} />
      <circle cx={100} cy={100} r={10} fill={GOLD_DEEP} stroke="none" />
    </g>
  </svg>
);

const Act1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gearRot = frame * 1.6;
  const headlineIn = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 90 } });
  const pillIn = spring({ frame: frame - 2, fps, config: { damping: 16, stiffness: 110 } });
  const imgIn = spring({ frame: frame - 16, fps, config: { damping: 14, stiffness: 80 } });
  const cards = [
    { text: "1. Steep CLI Jargon & Acronyms", delay: 22 },
    { text: "2. Runaway AI Token Spend Anxiety", delay: 34 },
    { text: "3. Zero Visibility Into Autonomous Workers", delay: 46 },
  ];
  const imgStyle: React.CSSProperties = {
    position: "absolute",
    right: 120,
    top: 260,
    width: 720,
    height: 480,
    borderRadius: 24,
    overflow: "hidden",
    border: `2px solid ${GC_TOKENS.goldBorder}`,
    boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 40px rgba(215,179,93,0.18)",
    transform: `scale(${0.92 + imgIn * 0.08}) translateY(${(1 - imgIn) * 30}px)`,
    opacity: imgIn,
  };
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle }}>
      <div style={{ position: "absolute", top: 90, left: 100 }}>
        <Gear size={150} rotation={gearRot} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 280,
          padding: "10px 26px",
          borderRadius: 999,
          border: `1.5px solid ${GC_TOKENS.goldBorder}`,
          color: GOLD,
          fontFamily: GC_TOKENS.fontLabel,
          letterSpacing: 3,
          fontSize: 20,
          background: "rgba(215,179,93,0.10)",
          transform: `scale(${0.6 + pillIn * 0.4})`,
          opacity: pillIn,
        }}
      >
        GAS CITY TUTOR v3.1 • $0.00 INTERACTIVE ACADEMY
      </div>
      <h1
        style={{
          position: "absolute",
          top: 200,
          left: 100,
          width: 1000,
          fontFamily: GC_TOKENS.fontDisplay,
          fontSize: 74,
          fontWeight: 700,
          lineHeight: 1.08,
          color: GC_TOKENS.textPrimary,
          margin: 0,
          transform: `translateY(${(1 - headlineIn) * 50}px)`,
          opacity: headlineIn,
          textShadow: "0 6px 24px rgba(0,0,0,0.6)",
        }}
      >
        Master Multi-Agent Engineering — <span style={{ color: GOLD }}>Like a Precision Steam Engine</span>
      </h1>
      {cards.map((c, i) => {
        const s = spring({ frame: frame - c.delay, fps, config: { damping: 14, stiffness: 110 } });
        return (
          <ThreeDGlassCard
            key={i}
            enterFrame={c.delay}
            style={{
              position: "absolute",
              top: 470 + i * 120,
              left: 100,
              width: 720,
              padding: "22px 28px",
              transform: `translateX(${(1 - s) * -60}px)`,
              opacity: s,
              fontFamily: GC_TOKENS.fontLabel,
              fontSize: 28,
              color: GC_TOKENS.textPrimary,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span style={{ color: EMERALD, fontSize: 24 }}>◆</span>
            {c.text}
          </ThreeDGlassCard>
        );
      })}
      <div style={imgStyle}>
        <Img
          src={staticFile("brand/characters.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </AbsoluteFill>
  );
};

const Station: React.FC<{ index: number; label: string; active: boolean }> = ({ index, label, active }) => (
  <div
    style={{
      position: "absolute",
      top: 310,
      left: 120 + index * 360,
      width: 300,
      textAlign: "center",
      opacity: active ? 1 : 0.45,
      transform: `scale(${active ? 1.08 : 0.96})`,
      transition: "none",
    }}
  >
    <div
      style={{
        width: 96,
        height: 96,
        margin: "0 auto 18px",
        borderRadius: "50%",
        border: `3px solid ${active ? GOLD : GC_TOKENS.glassBorder}`,
        background: active ? "rgba(215,179,93,0.22)" : "rgba(12,22,38,0.6)",
        boxShadow: active ? `0 0 36px rgba(215,179,93,0.55), inset 0 0 18px rgba(242,217,149,0.35)` : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: active ? GOLD : GC_TOKENS.textMuted,
        fontFamily: GC_TOKENS.fontDisplay,
        fontSize: 38,
        fontWeight: 700,
      }}
    >
      {index + 1}
    </div>
    <div
      style={{
        color: active ? EMERALD_BRIGHT : GC_TOKENS.textMuted,
        fontFamily: GC_TOKENS.fontLabel,
        fontSize: 22,
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
    <div
      style={{
        position: "absolute",
        top: 185,
        left: "50%",
        width: 4,
        height: 105,
        marginLeft: -2,
        background: `linear-gradient(180deg, ${active ? GOLD : GC_TOKENS.glassBorder}, transparent)`,
        boxShadow: active ? "0 0 10px rgba(242,217,149,0.6)" : "none",
      }}
    />
  </div>
);

const Act2: React.FC = () => {
  const frame = useCurrentFrame();
  const stations = [
    "Station 1: File Bead (gc bd create)",
    "Station 2: Sling Polecat (gc sling)",
    "Station 3: Witness Health Patrol",
    "Station 4: Refinery Quality & Merge Gate",
    "Station 5: Wisp & Dolt Ledger Cleanup",
  ];
  // progression: bead glides across over the full act
  const beadX = interpolate(frame, [0, 480], [140, 1560], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const activeIdx = Math.min(4, Math.floor((frame / 480) * 5));
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle }}>
      <h2
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: GC_TOKENS.fontDisplay,
          fontSize: 54,
          color: GC_TOKENS.textPrimary,
          margin: 0,
          letterSpacing: 1,
        }}
      >
        The 5-Station Brass Conveyor
      </h2>
      {/* conveyor track */}
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 60,
          right: 60,
          height: 10,
          borderRadius: 5,
          background: `linear-gradient(90deg, ${GC_TOKENS.gold600}, ${GOLD_DEEP}, ${GC_TOKENS.gold600})`,
          boxShadow: "0 4px 14px rgba(0,0,0,0.6), inset 0 1px 0 rgba(242,217,149,0.4)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 60,
          right: 60,
          height: 4,
          background: "repeating-linear-gradient(90deg, rgba(215,179,93,0.55) 0 26px, transparent 26px 52px)",
        }}
      />
      {/* stations */}
      {stations.map((s, i) => (
        <Station key={i} index={i} label={s} active={i === activeIdx} />
      ))}
      {/* bead gliding on track */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: beadX - 70,
          width: 140,
          height: 140,
          borderRadius: 20,
          overflow: "hidden",
          border: `2px solid ${GOLD}`,
          boxShadow: `0 0 30px rgba(242,217,149,0.55), 0 16px 30px rgba(0,0,0,0.6)`,
        }}
      >
        <Img src={staticFile("brand/bead-on-belt.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </AbsoluteFill>
  );
};

const Act3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uiIn = spring({ frame: frame - 6, fps, config: { damping: 13, stiffness: 80 } });
  const lexIn = spring({ frame: frame - 22, fps, config: { damping: 13, stiffness: 80 } });
  const badges = [
    { text: "40 Clickable Plain-English Jargon Tooltips + A–Z Glossary", delay: 30 },
    { text: "Zero-Install Simulated Browser Terminal + 14 Micro-Practices", delay: 52 },
    { text: "Calm 5-Chapter Beginner Mode vs. 88-Command Operator Mode", delay: 74 },
    { text: "45 Vetted Community Tools & Official Registry Packs — $0.00", delay: 96 },
  ];
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle }}>
      <h2
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: GC_TOKENS.fontDisplay,
          fontSize: 54,
          color: GC_TOKENS.textPrimary,
          margin: 0,
        }}
      >
        Beginner UX <span style={{ color: GOLD }}>&amp; Key Benefits</span>
      </h2>
      <ThreeDGlassCard
        style={{
          position: "absolute",
          left: 90,
          top: 170,
          width: 680,
          height: 460,
          ...glassPanelStyle,
          padding: 14,
          transform: `translateY(${(1 - uiIn) * 50}px)`,
          opacity: uiIn,
        }}
      >
        <div style={{ width: "100%", height: "100%", borderRadius: 12, overflow: "hidden" }}>
          <Img src={staticFile("brand/tutor-v3-ui.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </ThreeDGlassCard>
      <ThreeDGlassCard
        style={{
          position: "absolute",
          left: 90,
          top: 660,
          width: 680,
          height: 260,
          ...glassPanelStyle,
          padding: 14,
          transform: `translateY(${(1 - lexIn) * 50}px)`,
          opacity: lexIn,
        }}
      >
        <div style={{ width: "100%", height: "100%", borderRadius: 12, overflow: "hidden" }}>
          <Img src={staticFile("brand/lexicon.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </ThreeDGlassCard>
      <div style={{ position: "absolute", left: 820, top: 160, width: 940 }}>
        {badges.map((b, i) => {
          const s = spring({ frame: frame - b.delay, fps, config: { damping: 12, stiffness: 120 } });
          return (
            <ThreeDGlassCard
              key={i}
              enterFrame={b.delay}
              highlight
              style={{
                marginBottom: 26,
                padding: "24px 28px",
                ...goldGlassPanelStyle,
                transform: `translateX(${(1 - s) * 70}px)`,
                opacity: s,
                fontFamily: GC_TOKENS.fontLabel,
                fontSize: 25,
                lineHeight: 1.35,
                color: GC_TOKENS.textPrimary,
                display: "flex",
                gap: 18,
                alignItems: "center",
              }}
            >
              <span
                style={{
                  color: GOLD,
                  fontSize: 30,
                  fontFamily: GC_TOKENS.fontDisplay,
                  fontWeight: 700,
                }}
              >
                {i + 1}.
              </span>
              <span>{b.text}</span>
            </ThreeDGlassCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Act4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 90 } });
  const fadeOut = interpolate(frame, [355, 390], [1, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const lines = [
    "Live Web Academy: https://gas-city-tutor.ralph-behnke91.workers.dev",
    "Install Native Pack: gc import add https://github.com/behnker/Gas_City_Tutor",
    "GitHub & Registry: github.com/behnker/Gas_City_Tutor • registry.gascity.com",
  ];
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle, opacity: fadeOut }}>
      <ThreeDGlassCard
        enterFrame={10}
        highlight
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 1240,
          transform: `translate(-50%, -50%) scale(${0.9 + cardIn * 0.1})`,
          opacity: cardIn,
          ...goldGlassPanelStyle,
          borderRadius: 28,
          padding: "56px 64px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            color: GOLD,
            fontFamily: GC_TOKENS.fontLabel,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          How To Get Started
        </div>
        <h2
          style={{
            fontFamily: GC_TOKENS.fontDisplay,
            fontSize: 62,
            color: GC_TOKENS.textPrimary,
            margin: "0 0 32px",
            lineHeight: 1.1,
          }}
        >
          Launch Your <span style={{ color: GOLD }}>First Mission</span>
        </h2>
        <div
          style={{
            background: "rgba(3, 6, 12, 0.85)",
            border: `1px solid ${GC_TOKENS.glassBorder}`,
            borderRadius: 16,
            padding: "28px 32px",
            fontFamily: GC_TOKENS.fontMono,
            fontSize: 21,
            color: EMERALD_BRIGHT,
            textAlign: "left",
            lineHeight: 1.9,
          }}
        >
          {lines.map((l, i) => (
            <div key={i}>
              <span style={{ color: GOLD }}>$</span> {l}
            </div>
          ))}
        </div>
      </ThreeDGlassCard>
    </AbsoluteFill>
  );
};

export const GasCityTutorPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle }}>
      <Audio src={staticFile("audio/gct-master.mp3")} />
      <ParallaxGearField themeId="steampunk-glass" opacity={0.18} />
      <FloatingEmberParticles count={30} color="#f2d995" speed={0.85} />
      <div style={{ position: "absolute", right: 72, bottom: 48 }}>
        <AudioReactiveSpectrum audioSrc="audio/gct-master.mp3" bars={28} height={46} />
      </div>
      <Sequence from={0} durationInFrames={300}>
        <Act1 />
      </Sequence>
      <Sequence from={300} durationInFrames={480} name="act2">
        <Act2 />
      </Sequence>
      <Sequence from={780} durationInFrames={450} name="act3">
        <Act3 />
      </Sequence>
      <Sequence from={1230} durationInFrames={390} name="act4">
        <Act4 />
      </Sequence>
      <CaptionStrip />
      <ProgressBar />
    </AbsoluteFill>
  );
};
