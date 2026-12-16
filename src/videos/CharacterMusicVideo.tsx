import React from "react";
import { AbsoluteFill, Audio, Img, useCurrentFrame, interpolate, staticFile } from "remotion";
import { getThemeBackgroundStyle, BRAND_THEMES } from "../templates/themes";
import {
  AudioReactiveSpectrum,
  FloatingEmberParticles,
  ParallaxGearField,
  ThreeDGlassCard,
  useAudioEnergy,
} from "../components/MotionPrimitives";

const AUDIO = "audio/character-music-master.mp3";
const T = BRAND_THEMES["steampunk-glass"];

const ActTag: React.FC<{ text: string; frame: number; start: number }> = ({ text, frame, start }) => (
  <div
    style={{
      position: "absolute", top: 44, left: 72, opacity: interpolate(frame, [start, start + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      fontFamily: T.fontMono, fontSize: 20, letterSpacing: 6, color: T.accentPrimary,
      border: `1px solid ${T.accentBorder}`, borderRadius: 999, padding: "10px 26px",
      background: "rgba(12,22,38,0.72)",
    }}
  >
    {text}
  </div>
);

const BeatCounter: React.FC<{ frame: number; beat: number }> = ({ frame, beat }) => (
  <div style={{ position: "absolute", top: 48, right: 72, fontFamily: T.fontMono, color: T.accentTertiary, fontSize: 20, letterSpacing: 3 }}>
    BEAT {Math.floor(beat).toString().padStart(3, "0")} · 124 BPM
  </div>
);

const RhythmWaveform: React.FC<{ frame: number; beatPulse: number }> = ({ frame, beatPulse }) => {
  const points = Array.from({ length: 60 }).map((_, i) => {
    const x = i * 28;
    const y = 40 + Math.sin(i * 0.6 + frame * 0.18) * (10 + beatPulse * 26) + Math.sin(i * 1.7 + frame * 0.05) * 8;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width="1660" height="80" viewBox="0 0 1660 80" style={{ position: "absolute", bottom: 90, left: 130 }}>
      <polyline points={points} fill="none" stroke={T.accentSecondary} strokeWidth={3} strokeLinecap="round" opacity={0.9} />
      <polyline points={points} fill="none" stroke={T.accentSecondary} strokeWidth={8} strokeLinecap="round" opacity={0.18 + beatPulse * 0.3} />
    </svg>
  );
};

const Act1: React.FC<{ frame: number; beat: number; beatPulse: number }> = ({ frame, beat, beatPulse }) => {
  const start = 0;
  const zoom = 1 + beatPulse * 0.045;
  const drift = interpolate(frame, [0, 270], [-24, 24]);
  const startBracketX = interpolate(frame, [20, 160], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const endBracketX = interpolate(frame, [150, 270], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <ActTag text="ACT 1 // DIRECTOR'S STORYBOARD HUD" frame={frame} start={4} />
      <BeatCounter frame={frame} beat={beat} />
      <div style={{ position: "absolute", top: 120, left: 130, right: 130, bottom: 190 }}>
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 28, border: `1.5px solid ${T.accentBorder}`, boxShadow: "0 30px 60px rgba(0,0,0,0.55)", transform: `scale(${zoom}) translateX(${drift}px)` }}>
          <Img src={staticFile("brand/characters.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,9,18,0.15), rgba(5,9,18,0.45))" }} />
          {/* Start bracket */}
          <div style={{ position: "absolute", top: 26, left: 30 + startBracketX * 30, opacity: startBracketX }}>
            <div style={{ width: 90, height: 8, background: T.accentPrimary }} />
            <div style={{ width: 8, height: 60, background: T.accentPrimary }} />
            <div style={{ fontFamily: T.fontMono, fontSize: 18, color: T.accentPrimary, letterSpacing: 2, marginTop: 6 }}>START FRAME</div>
          </div>
          {/* End bracket */}
          <div style={{ position: "absolute", bottom: 30, right: 30 + endBracketX * 30, opacity: endBracketX, textAlign: "right" }}>
            <div style={{ width: 90, height: 8, background: T.accentTertiary, marginLeft: "auto" }} />
            <div style={{ width: 8, height: 60, background: T.accentTertiary, marginLeft: "auto" }} />
            <div style={{ fontFamily: T.fontMono, fontSize: 18, color: T.accentTertiary, letterSpacing: 2, marginTop: 6 }}>END FRAME</div>
          </div>
          {/* Camera motion vector */}
          <svg style={{ position: "absolute", inset: 0 }} width="100%" height="100%">
            <line x1="18%" y1="78%" x2={`${18 + startBracketX * 40}%`} y2="30%" stroke={T.accentPrimary} strokeWidth={3} strokeDasharray="10 8" />
          </svg>
        </div>
      </div>
      <RhythmWaveform frame={frame} beatPulse={beatPulse} />
      <div style={{ position: "absolute", top: 120, left: 130, right: 130, display: "flex", justifyContent: "space-between", pointerEvents: "none" }}>
        <div style={{ fontFamily: T.fontLabel, fontSize: 34, fontWeight: 700, color: T.textPrimary, textShadow: "0 4px 24px rgba(0,0,0,0.7)", opacity: interpolate(frame, [8, 40], [0, 1], { extrapolateRight: "clamp" }) }}>
          ANIMATED CHARACTER MODE
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Act2: React.FC<{ frame: number; beatPulse: number }> = ({ frame, beatPulse }) => {
  return (
    <AbsoluteFill>
      <ActTag text="ACT 2 // DUAL-MODE CHOREOGRAPHY" frame={frame} start={272} />
      <div style={{ position: "absolute", top: 128, left: 64, right: 64, display: "flex", gap: 28 }}>
        <ThreeDGlassCard themeId="steampunk-glass" enterFrame={278} style={{ flex: 1, padding: 0, overflow: "hidden" }}>
          <Img src={staticFile("brand/characters.jpg")} style={{ width: "100%", height: 430, objectFit: "cover", display: "block" }} />
          <div style={{ padding: "18px 22px" }}>
            <div style={{ fontFamily: T.fontMono, fontSize: 16, letterSpacing: 4, color: T.accentPrimary }}>ANIMATED STEEMPUNK CREW</div>
            <div style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, marginTop: 6 }}>Motion / Stylized Mode</div>
          </div>
        </ThreeDGlassCard>
        <ThreeDGlassCard themeId="steampunk-glass" enterFrame={292} highlight style={{ flex: 1, padding: 0, overflow: "hidden" }}>
          <Img src={staticFile("brand/freerouter-v2-cockpit.jpg")} style={{ width: "100%", height: 430, objectFit: "cover", display: "block" }} />
          <div style={{ padding: "18px 22px" }}>
            <div style={{ fontFamily: T.fontMono, fontSize: 16, letterSpacing: 4, color: T.accentTertiary }}>REAL-LIFE STUDIO ANCHOR</div>
            <div style={{ fontFamily: T.fontDisplay, fontSize: 24, fontWeight: 700, marginTop: 6 }}>Photorealistic Anchor Frame</div>
          </div>
        </ThreeDGlassCard>
      </div>
      <div style={{ position: "absolute", bottom: 84, left: 64, right: 64 }}>
        <div style={{ fontFamily: T.fontMono, fontSize: 22, letterSpacing: 2, color: T.accentPrimary, textAlign: "center", opacity: interpolate(frame, [300, 340], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Camera: Dolly-In + 12° Orbit · Beat-Cut Every 4 Bars · Identity Lock: ON
        </div>
        <div style={{ height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 99, marginTop: 16, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${((frame - 270) / 285) * 100}%`, background: `linear-gradient(90deg, ${T.accentPrimary}, ${T.accentSecondary})` }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ACTORS = [
  { name: "The Mayor Conductor", sub: "Conducting Spotlight", accent: "#f2d995" },
  { name: "Polecat Rhythm Sprinter", sub: "Beat-Cut Runner", accent: "#6ec4e8" },
  { name: "Witness Spotlight Sentinel", sub: "Guarding the Frame", accent: "#6db58a" },
  { name: "Refinery Bass Master", sub: "Low-End Authority", accent: "#e08fcf" },
];

const Act3: React.FC<{ frame: number; beatPulse: number; bass: number }> = ({ frame, beatPulse, bass }) => {
  return (
    <AbsoluteFill>
      <ActTag text="ACT 3 // 4-CHARACTER RHYTHM ENSEMBLE" frame={frame} start={556} />
      <div style={{ position: "absolute", top: 132, left: 44, right: 44, display: "flex", gap: 22, height: 620 }}>
        {ACTORS.map((a, i) => {
          const phase = i * 0.9;
          const bounce = 1 + (bass * 0.22 + beatPulse * 0.14) * Math.abs(Math.sin(frame * 0.22 + phase));
          const ty = -Math.abs(Math.sin(frame * 0.24 + phase)) * (34 + bass * 46);
          return (
            <ThreeDGlassCard key={a.name} themeId="steampunk-glass" enterFrame={560 + i * 18} highlight style={{ flex: 1, transform: `translateY(${ty}px) scale(${bounce})`, boxShadow: `0 0 ${30 + bass * 60}px ${a.accent}${Math.round(40 + bass * 80).toString(16).padStart(2, "0")}, 0 20px 46px rgba(0,0,0,0.5)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 110, height: 110, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, ${a.accent}, #0a1422 75%)`, border: `2px solid ${a.accent}`, boxShadow: `0 0 ${20 + bass * 46}px ${a.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.fontDisplay, fontWeight: 800, fontSize: 40, color: "#050912" }}>
                {i + 1}
              </div>
              <div style={{ fontFamily: T.fontDisplay, fontWeight: 700, fontSize: 24, marginTop: 20, textAlign: "center", color: T.textPrimary }}>{a.name}</div>
              <div style={{ fontFamily: T.fontMono, fontSize: 15, color: a.accent, letterSpacing: 3, marginTop: 10 }}>{a.sub}</div>
            </ThreeDGlassCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Act4: React.FC<{ frame: number }> = ({ frame }) => {
  const spin = frame * 0.09;
  return (
    <AbsoluteFill>
      <ActTag text="ACT 4 // GRAND FINALE DROP" frame={frame} start={842} />
      <div style={{ position: "absolute", top: 120, right: 90, opacity: 0.6 }}>
        <svg width="260" height="260" viewBox="0 0 260 260">
          <g transform={`rotate(${spin} 130 130)`}>
            <circle cx="130" cy="130" r="90" fill="none" stroke={T.accentPrimary} strokeWidth="6" strokeDasharray="14 10" />
            {Array.from({ length: 12 }).map((_, i) => <rect key={i} x="127" y="28" width="6" height="18" fill={T.accentPrimary} transform={`rotate(${i * 30} 130 130)`} />)}
          </g>
          <g transform={`rotate(${-spin * 1.4} 130 130)`}>
            <circle cx="130" cy="130" r="52" fill="none" stroke={T.accentSecondary} strokeWidth="5" strokeDasharray="10 8" />
          </g>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 130, left: 130, right: 60, textAlign: "center" }}>
        <div style={{ fontFamily: T.fontMono, fontSize: 24, letterSpacing: 10, color: T.accentPrimary, opacity: interpolate(frame, [848, 890], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          CHARACTER & REAL-LIFE
        </div>
        <div style={{ fontFamily: T.fontDisplay, fontSize: 78, fontWeight: 800, lineHeight: 1.05, marginTop: 18, opacity: interpolate(frame, [870, 920], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          MUSIC VIDEO <span style={{ color: T.accentPrimary }}>STUDIO</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 90, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <AudioReactiveSpectrum audioSrc={AUDIO} bars={48} themeId="steampunk-glass" intensity={1.35} height={120} />
      </div>
    </AbsoluteFill>
  );
};

export const CharacterMusicVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { bass } = useAudioEnergy(AUDIO);
  const beat = (frame / 30) * (124 / 60);
  const beatPulse = Math.pow(Math.max(0, Math.cos((beat % 1) * Math.PI * 2)), 3);
  const pulse = Math.min(1, beatPulse * 0.7 + bass * 0.6);

  return (
    <AbsoluteFill style={getThemeBackgroundStyle("steampunk-glass")}>
      <Audio src={staticFile(AUDIO)} />
      <ParallaxGearField themeId="steampunk-glass" opacity={0.2} />
      <FloatingEmberParticles count={34} color="#f2d995" speed={1 + pulse * 0.6} />
      {/* Neon brass rim light */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: `linear-gradient(90deg, transparent, ${T.accentPrimary}, transparent)`, opacity: 0.35 + pulse * 0.5 }} />
      {/* Spotlight */}
      <div style={{ position: "absolute", top: 0, left: "50%", width: 900, height: 900, transform: "translateX(-50%)", background: `radial-gradient(ellipse at top, ${T.accentPrimary}33, transparent 60%)`, opacity: 0.4 + pulse * 0.6 }} />

      {frame < 270 && <Act1 frame={frame} beat={beat} beatPulse={pulse} />}
      {frame >= 270 && frame < 555 && <Act2 frame={frame} beatPulse={pulse} />}
      {frame >= 555 && frame < 840 && <Act3 frame={frame} beatPulse={pulse} bass={bass} />}
      {frame >= 840 && <Act4 frame={frame} />}
    </AbsoluteFill>
  );
};
