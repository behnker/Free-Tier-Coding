#!/usr/bin/env node
// scripts/mix-master-audio.mjs — 48kHz Stereo Auto-Ducked Voiceover + Suno Music Bed Master Mixer
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { loadStoryboards } from "./script-review.mjs";

const force = process.argv.includes("--force");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const musicSrc = path.join(root, "public/audio/suno-gqom-source.mp3");
if (!fs.existsSync(musicSrc)) {
  throw new Error(`Missing Suno source track at ${musicSrc}`);
}

function probeDuration(filePath) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", filePath],
    { encoding: "utf8" }
  ).trim();
  return Number(Number(out).toFixed(2));
}

const storyboards = loadStoryboards();
const summary = {};

for (const [compId, item] of Object.entries(storyboards.videos)) {
  if (!item.masterAudioFile) continue;
  if (item.flaggedForHumanReview || item.reviewStatus === "needs-human-review") continue;

  const masterFull = path.join(root, item.masterAudioFile);
  if (fs.existsSync(masterFull) && !force) {
    const dur = probeDuration(masterFull);
    summary[compId] = { masterFile: item.masterAudioFile, durationSec: dur, frames30fps: Math.round(dur * 30) };
    console.log(`==> [${compId}] Kept existing stereo master: ${item.masterAudioFile} (${dur}s = ${summary[compId].frames30fps}f)`);
    continue;
  }

  const startSec = Number(item.musicStartSec || 0);

  if (!item.voFile) {
    // Pure instrumental relaxing master (45.0s = 1350 frames @ 30fps) with warm harmonic EQ & smooth fades
    const targetDur = 45.0;
    console.log(`==> [${compId}] Mastering 48kHz stereo instrumental (${targetDur}s from Suno @ ${startSec}s)...`);
    execFileSync(
      "ffmpeg",
      [
        "-y",
        "-ss",
        String(startSec),
        "-t",
        String(targetDur),
        "-i",
        musicSrc,
        "-af",
        `aformat=sample_rates=48000:channel_layouts=stereo,lowpass=f=9500,aecho=0.8:0.88:45:0.18,afade=t=in:st=0:d=2.5,afade=t=out:st=${(targetDur - 3.5).toFixed(2)}:d=3.5,loudnorm=I=-14:TP=-1.5:LRA=11`,
        "-ac",
        "2",
        "-ar",
        "48000",
        "-b:a",
        "192k",
        masterFull,
      ],
      { stdio: "ignore" }
    );
  } else {
    const voFull = path.join(root, item.voFile);
    if (!fs.existsSync(voFull)) {
      throw new Error(`Missing VO file ${voFull} for ${compId} — run generate-voiceovers.mjs first`);
    }
    const voDur = probeDuration(voFull);
    // For CharacterMusicVideo, give an extended musical dance outro (+18s after VO); for standard explainers, +3.2s tail
    const tailPad = compId === "CharacterMusicVideo" ? 18.0 : 3.2;
    const totalDur = Math.ceil(voDur + tailPad);
    const duckDb = Number(item.duckingDb ?? -16.5);
    const voEnd = (voDur + 0.8).toFixed(2);
    const fadeOutStart = Math.max(1, totalDur - 2.6).toFixed(2);

    console.log(`==> [${compId}] Mixing 48kHz stereo VO (${voDur}s) + auto-ducked Suno (${duckDb}dB -> swell after ${voEnd}s, total ${totalDur}s)...`);
    // Duck music to duckDb while VO plays (0.4s .. voEnd), then swell smoothly up by +6dB in the musical tail before fade-out
    const filter = [
      `[0:a]adelay=500|500,aformat=sample_rates=48000:channel_layouts=stereo,volume=1.12[vo]`,
      `[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume='if(lt(t,${voEnd}),${Math.pow(10, duckDb / 20).toFixed(4)},${Math.min(0.75, Math.pow(10, (duckDb + 6.5) / 20)).toFixed(4)})':eval=frame,afade=t=in:st=0:d=1.2,afade=t=out:st=${fadeOutStart}:d=2.6[bgm]`,
      `[vo][bgm]amix=inputs=2:duration=longest:dropout_transition=0:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]`,
    ].join(";");

    execFileSync(
      "ffmpeg",
      [
        "-y",
        "-i",
        voFull,
        "-ss",
        String(startSec),
        "-t",
        String(totalDur),
        "-i",
        musicSrc,
        "-filter_complex",
        filter,
        "-map",
        "[out]",
        "-t",
        String(totalDur),
        "-ac",
        "2",
        "-ar",
        "48000",
        "-b:a",
        "192k",
        masterFull,
      ],
      { stdio: "ignore" }
    );
  }

  const finalDur = probeDuration(masterFull);
  summary[compId] = {
    masterFile: item.masterAudioFile,
    durationSec: finalDur,
    frames30fps: Math.round(finalDur * 30),
  };
  console.log(`    MASTERED ${item.masterAudioFile} (${finalDur}s -> ${summary[compId].frames30fps} frames @ 30fps, 48kHz stereo -14 LUFS)`);
}

fs.writeFileSync(path.join(root, "public/audio/master-audio-manifest.json"), JSON.stringify(summary, null, 2));
console.log("==> Wrote public/audio/master-audio-manifest.json");
