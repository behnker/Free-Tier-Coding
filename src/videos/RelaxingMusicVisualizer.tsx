import React from "react";
import { AbsoluteFill, Audio, useCurrentFrame, interpolate, staticFile } from "remotion";
import { getThemeBackgroundStyle, BRAND_THEMES } from "../templates/themes";
import { FloatingEmberParticles, useAudioEnergy } from "../components/MotionPrimitives";

const AUDIO = "audio/relaxing-music-master.mp3";
const T = BRAND_THEMES["aurora-zen"];

interface Dials { reactivity: number; flowSpeed: number; bloom: number; particleDensity: number }

const dialsAt = (frame: number): Dials => {
  if (frame < 420) {
    return { reactivity: 0.35, flowSpeed: 0.55, bloom: 0.45, particleDensity: 24 };
  }
  if (frame < 930) {
    const t = interpolate(frame, [420, 930], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return {
      reactivity: interpolate(t, [0, 1], [0.35, 1.25]),
      flowSpeed: interpolate(t, [0, 1], [0.55, 1.15]),
      bloom: interpolate(t, [0, 1], [0.45, 0.95]),
      particleDensity: interpolate(t, [0, 1], [24, 56]),
    };
  }
  if (frame < 1020) {
    const t = interpolate(frame, [930, 1020], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return {
      reactivity: interpolate(t, [0, 1], [1.25, 1.40]),
      flowSpeed: interpolate(t, [0, 1], [1.15, 1.30]),
      bloom: interpolate(t, [0, 1], [0.95, 1.10]),
      particleDensity: interpolate(t, [0, 1], [56, 64]),
    };
  }
  const t = interpolate(frame, [1020, 1350], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return {
    reactivity: interpolate(t, [0, 1], [1.40, 0.28]),
    flowSpeed: interpolate(t, [0, 1], [1.30, 0.45]),
    bloom: interpolate(t, [0, 1], [1.10, 0.38]),
    particleDensity: interpolate(t, [0, 1], [64, 20]),
  };
};

const PhaseCaption: React.FC<{ frame: number }> = ({ frame }) => {
  const text = frame < 420
    ? "PHASE 1 — GENTLE BREATHING CALM"
    : frame < 930
      ? "PHASE 2 — HARMONIC AURORA SWELL"
      : "PHASE 3 — DEEP RESONANCE & SERENE RETURN";
  return (
    <div style={{ position: "absolute", top: 44, left: 72, fontFamily: T.fontMono, fontSize: 20, letterSpacing: 6, color: T.accentPrimary }}>
      AURORA SILK • BEAT-SYNCED RELAXING VISUALIZER
      <div style={{ fontFamily: T.fontLabel, fontSize: 14, letterSpacing: 3, color: T.textMuted, marginTop: 10 }}>{text}</div>
    </div>
  );
};

const AuroraRibbons: React.FC<{ frame: number; flowSpeed: number; mid: number; reactivity: number }> = ({ frame, flowSpeed, mid, reactivity }) => {
  const ribbons = Array.from({ length: 5 });
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {ribbons.map((_, i) => {
        const baseY = 260 + i * 160;
        const amp = (40 + i * 18) * (0.6 + mid * reactivity * 0.9);
        const phase = frame * 0.012 * flowSpeed + i * 1.4;
        const pts = Array.from({ length: 33 }).map((_, j) => {
          const x = j * 60;
          const y = baseY + Math.sin(x * 0.004 + phase) * amp + Math.sin(x * 0.011 - phase * 1.6) * amp * 0.4;
          return `${j === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
        }).join(" ");
        const colors = ["#6ee7b7", "#93c5fd", "#fcd34d", "#6ee7b7", "#93c5fd"];
        return <path key={i} d={`${pts} L1920,1080 L0,1080 Z`} fill={`${colors[i]}14`} />;
      })}
      {ribbons.map((_, i) => {
        const baseY = 260 + i * 160;
        const amp = (40 + i * 18) * (0.6 + mid * reactivity * 0.9);
        const phase = frame * 0.012 * flowSpeed + i * 1.4;
        const pts = Array.from({ length: 33 }).map((_, j) => {
          const x = j * 60;
          const y = baseY + Math.sin(x * 0.004 + phase) * amp + Math.sin(x * 0.011 - phase * 1.6) * amp * 0.4;
          return `${j === 0 ? "M" : "L"}${x},${y.toFixed(1)}`;
        }).join(" ");
        const colors = ["#6ee7b7", "#93c5fd", "#fcd34d", "#6ee7b7", "#93c5fd"];
        return <path key={`l${i}`} d={pts} fill="none" stroke={colors[i]} strokeWidth={3} opacity={0.55} />;
      })}
    </svg>
  );
};

const Mandala: React.FC<{ frame: number; bass: number; reactivity: number; spectrum32: number[] }> = ({ frame, bass, reactivity, spectrum32 }) => {
  const scale = 1 + bass * 0.28 * reactivity;
  const rotation = (frame * 0.06) % 360;
  const rings = [70, 120, 180, 250];
  return (
    <svg width="960" height="960" viewBox="0 0 960 960" style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%, -50%) scale(${scale})`, opacity: 0.9 }}>
      <g transform={`rotate(${rotation} 480 480)`}>
        {rings.map((r, i) => (
          <circle key={i} cx="480" cy="480" r={r} fill="none" stroke={i === 1 ? "#fcd34d" : "#93c5fd"} strokeWidth={i === 2 ? 3 : 2} opacity={0.55 - i * 0.08} strokeDasharray={i % 2 ? "6 10" : "none"} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const x = 480 + Math.cos(a) * 200;
          const y = 480 + Math.sin(a) * 200;
          const a2 = ((i + 0.5) * 30 * Math.PI) / 180;
          const x2 = 480 + Math.cos(a2) * 250;
          const y2 = 480 + Math.sin(a2) * 250;
          return <path key={`p${i}`} d={`M480,480 L${x},${y} L${x2},${y2} Z`} fill="#6ee7b7" opacity={0.16} />;
        })}
        {spectrum32.slice(0, 16).map((v, i) => {
          const a = (i * 22.5 * Math.PI) / 180;
          const len = 130 + v * 220 * reactivity;
          return <line key={`ray${i}`} x1="480" y1="480" x2={480 + Math.cos(a) * len} y2={480 + Math.sin(a) * len} stroke="#6ee7b7" strokeWidth={2} opacity={0.35 + v * 0.3} />;
        })}
        <circle cx="480" cy="480" r="14" fill="#fcd34d" opacity={0.8} />
      </g>
    </svg>
  );
};

const DialBar: React.FC<{ label: string; value: number; max: number; color: string }> = ({ label, value, max, color }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: T.fontMono, fontSize: 13, letterSpacing: 2, color: T.textMuted, marginBottom: 6 }}>
      <span>{label}</span>
      <span style={{ color }}>{value.toFixed(2)}</span>
    </div>
    <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${Math.min(100, (value / max) * 100)}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, borderRadius: 99, boxShadow: `0 0 12px ${color}66` }} />
    </div>
  </div>
);

export const RelaxingMusicVisualizer: React.FC = () => {
  const frame = useCurrentFrame();
  const { bass, mid, high, spectrum32 } = useAudioEnergy(AUDIO);
  const dials = dialsAt(frame);

  return (
    <AbsoluteFill style={getThemeBackgroundStyle("aurora-zen")}>
      <Audio src={staticFile(AUDIO)} />
      <AuroraRibbons frame={frame} flowSpeed={dials.flowSpeed} mid={mid} reactivity={dials.reactivity} />
      <Mandala frame={frame} bass={bass} reactivity={dials.reactivity} spectrum32={spectrum32} />
      <FloatingEmberParticles count={Math.round(dials.particleDensity)} color="#6ee7b7" speed={0.7 + dials.flowSpeed * 0.5} />
      <FloatingEmberParticles count={Math.round(dials.particleDensity / 2)} color="#93c5fd" speed={0.5 + dials.flowSpeed * 0.4} />
      <PhaseCaption frame={frame} />
      {/* Bloom glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 1400, height: 700, transform: "translate(-50%, -50%)", background: `radial-gradient(ellipse, ${T.accentPrimary}${Math.round(dials.bloom * 44).toString(16).padStart(2, "0")}, transparent 65%)`, pointerEvents: "none" }} />
      {/* HUD */}
      <div style={{ position: "absolute", bottom: 48, right: 56, width: 380, padding: 26, borderRadius: 22, background: T.glassBg, border: `1.5px solid ${T.glassBorder}`, backdropFilter: "blur(14px)", boxShadow: "0 18px 46px rgba(0,0,0,0.45)" }}>
        <div style={{ fontFamily: T.fontMono, fontSize: 14, letterSpacing: 5, color: T.accentPrimary, marginBottom: 18 }}>EFFECT DIALS</div>
        <DialBar label="BASS REACTIVITY" value={dials.reactivity} max={1.5} color="#6ee7b7" />
        <DialBar label="FLOW SPEED" value={dials.flowSpeed} max={1.4} color="#93c5fd" />
        <DialBar label="AURORA BLOOM" value={dials.bloom} max={1.2} color="#fcd34d" />
        <DialBar label="PARTICLE DENSITY" value={dials.particleDensity} max={72} color="#6ee7b7" />
        <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.textMuted, letterSpacing: 2, marginTop: 10 }}>
          bass {bass.toFixed(2)} · mid {mid.toFixed(2)} · high {high.toFixed(2)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
