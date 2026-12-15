#!/usr/bin/env node
// scripts/generate-voiceovers.mjs — Storyboard-driven ElevenLabs TTS generator with Human Review Gate
// Reads ELEVENLABS_API_KEY strictly from ~/.config/kilo/.env (never stored in repo)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadStoryboards } from "./script-review.mjs";

function readElevenLabsKey() {
  const envPath = path.join(os.homedir(), ".config", "kilo", ".env");
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^ELEVENLABS_API_KEY=(.*)$/);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  throw new Error("ELEVENLABS_API_KEY not found in ~/.config/kilo/.env");
}

const force = process.argv.includes("--force");
const filterId = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1] || "";

const key = readElevenLabsKey();
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const metaPath = path.join(root, "public/audio/vo-metadata.json");
const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")) : {};

const storyboards = loadStoryboards();

for (const [compId, item] of Object.entries(storyboards.videos)) {
  if (filterId && compId !== filterId) continue;
  if (!item.voFile || !item.voiceId) {
    console.log(`==> [${compId}] Instrumental / no voiceover configured — skipping TTS.`);
    continue;
  }
  if (item.flaggedForHumanReview || item.reviewStatus === "needs-human-review") {
    console.log(`==> [${compId}] HELD FOR HUMAN SCRIPT REVIEW (${item.reviewNote || "pending approval"}) — skipping TTS.`);
    continue;
  }

  const fullPath = path.join(root, item.voFile);
  if (fs.existsSync(fullPath) && !force) {
    const durStr = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", fullPath],
      { encoding: "utf8" }
    ).trim();
    const durationSec = Number(Number(durStr).toFixed(2));
    meta[compId] = {
      file: item.voFile,
      bytes: fs.statSync(fullPath).size,
      durationSec,
      recommendedFrames30fps: Math.ceil((durationSec + 3.0) * 30),
      script: item.narrationScript,
    };
    console.log(`==> [${compId}] Existing approved VO kept: ${item.voFile} (${durationSec}s -> ${meta[compId].recommendedFrames30fps}f)`);
    continue;
  }

  console.log(`==> [${compId}] Generating ElevenLabs voiceover (${item.voiceName})...`);
  const resp = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${item.voiceId}?output_format=mp3_44100_192`,
    {
      method: "POST",
      headers: {
        "xi-api-key": key,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        text: item.narrationScript,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.54,
          similarity_boost: 0.78,
          style: 0.22,
          use_speaker_boost: true,
        },
      }),
    }
  );
  if (!resp.ok) {
    const errTxt = await resp.text();
    throw new Error(`ElevenLabs HTTP ${resp.status} for ${compId}: ${errTxt.slice(0, 300)}`);
  }
  const buf = Buffer.from(await resp.arrayBuffer());
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, buf);

  const durStr = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", fullPath],
    { encoding: "utf8" }
  ).trim();
  const durationSec = Number(Number(durStr).toFixed(2));
  meta[compId] = {
    file: item.voFile,
    bytes: buf.length,
    durationSec,
    recommendedFrames30fps: Math.ceil((durationSec + 3.0) * 30),
    script: item.narrationScript,
  };
  console.log(`    SAVED ${item.voFile} (${(buf.length / 1024).toFixed(1)} KB, ${durationSec}s -> ${meta[compId].recommendedFrames30fps} frames @ 30fps)`);
}

fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
console.log("==> Updated public/audio/vo-metadata.json");
