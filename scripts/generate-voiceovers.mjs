#!/usr/bin/env node
// Generates broadcast-grade ElevenLabs voiceovers for both Steampunk videos
// Reads ELEVENLABS_API_KEY strictly from ~/.config/kilo/.env (never stored in repo)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function readElevenLabsKey() {
  const envPath = path.join(os.homedir(), ".config", "kilo", ".env");
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^ELEVENLABS_API_KEY=(.*)$/);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  throw new Error("ELEVENLABS_API_KEY not found in ~/.config/kilo/.env");
}

const VO_SCRIPTS = [
  {
    id: "gct-promo-vo",
    outFile: "public/audio/gct-promo-vo.mp3",
    // George - Warm, Captivating British Storyteller (Steampunk Mayor voice)
    voiceId: "JBFqnCBsd6RMkjVDRZzb",
    text: [
      "Welcome to Gas City — where autonomous AI software teams run like a precision brass steam engine.",
      "Most newcomers hit a wall with multi-agent orchestration: unfamiliar terminal jargon, runaway token bills, and zero visibility into what agents are actually building.",
      "Gas City Tutor version three solves this.",
      "Step through a calm, five-station brass conveyor — from filing your first Bead, to slinging autonomous Polecats, inspecting Witness patrols, passing Refinery quality gates, and sweeping transient Wisps clean.",
      "Click forty plain-English tooltips, practice in a zero-install browser simulator, and explore forty-five vetted community packs — completely free, at zero dollars.",
      "Open Gas City Tutor today, fire the pistons, and master autonomous software engineering."
    ].join(" ")
  },
  {
    id: "freerouter-explainer-vo",
    outFile: "public/audio/freerouter-explainer-vo.mp3",
    // Alice - Clear, Engaging British Educator (Chief Dispatch Architect voice)
    voiceId: "Xb7hH8MSUJpSbSDYk0k2",
    text: [
      "Running a multi-agent engineering town shouldn't drain your wallet — or expose private code to training models.",
      "Meet G-C FreeRouter version two-point-one: the local steampunk dispatch cockpit for Gas City.",
      "Point your city roles at localhost port forty-ten, and FreeRouter orchestrates eleven free-tier providers — including NVIDIA NIM, Groq L-P-U, Cloudflare AI Gateway, and Google AI Studio — in one resilient zero-dollar waterfall.",
      "When one vendor hits a rate limit, FreeRouter fails over in milliseconds.",
      "Its Critical tau-equals-zero quality gate refuses silent downgrades on Mayor architecture tasks, while its Zero-Train privacy shield blocks free endpoints that train on your prompts.",
      "Clone G-C FreeRouter, lock your spend to zero dollars, and keep Gas City's pistons firing around the clock."
    ].join(" ")
  }
];

const key = readElevenLabsKey();
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const meta = {};

for (const item of VO_SCRIPTS) {
  console.log(`==> Generating ElevenLabs voiceover: ${item.id}...`);
  const resp = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${item.voiceId}?output_format=mp3_44100_192`,
    {
      method: "POST",
      headers: {
        "xi-api-key": key,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        text: item.text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.52,
          similarity_boost: 0.78,
          style: 0.25,
          use_speaker_boost: true,
        },
      }),
    }
  );
  if (!resp.ok) {
    const errTxt = await resp.text();
    throw new Error(`ElevenLabs HTTP ${resp.status}: ${errTxt.slice(0, 300)}`);
  }
  const buf = Buffer.from(await resp.arrayBuffer());
  const fullPath = path.join(root, item.outFile);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, buf);

  const durStr = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", fullPath],
    { encoding: "utf8" }
  ).trim();
  const durationSec = Number(Number(durStr).toFixed(2));
  meta[item.id] = {
    file: item.outFile,
    bytes: buf.length,
    durationSec,
    recommendedFrames30fps: Math.ceil((durationSec + 3.0) * 30),
    script: item.text,
  };
  console.log(`    SAVED ${item.outFile} (${(buf.length / 1024).toFixed(1)} KB, ${durationSec}s -> ${meta[item.id].recommendedFrames30fps} frames @ 30fps)`);
}

fs.writeFileSync(path.join(root, "public/audio/vo-metadata.json"), JSON.stringify(meta, null, 2));
console.log("==> Wrote public/audio/vo-metadata.json");
