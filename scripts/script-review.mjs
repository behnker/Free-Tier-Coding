#!/usr/bin/env node
// scripts/script-review.mjs — Human-in-the-Loop Script Flagging, Customization & Approval Gate
// Usage:
//   node scripts/script-review.mjs list
//   node scripts/script-review.mjs flag <videoId> --note "Soften technical jargon in Act 2"
//   node scripts/script-review.mjs update <videoId> --script "Custom narration..." --theme executive-minimal
//   node scripts/script-review.mjs approve <videoId> --reviewer "ralph"
//   node scripts/script-review.mjs check <videoId>   (exits 2 if flagged for human review!)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const STORYBOARDS_PATH = path.join(ROOT, "plans", "storyboards.json");

export function loadStoryboards() {
  if (!fs.existsSync(STORYBOARDS_PATH)) {
    return { schema: 1, updatedAt: new Date().toISOString(), videos: {} };
  }
  return JSON.parse(fs.readFileSync(STORYBOARDS_PATH, "utf8"));
}

export function saveStoryboards(data) {
  fs.mkdirSync(path.dirname(STORYBOARDS_PATH), { recursive: true });
  data.updatedAt = new Date().toISOString();
  fs.writeFileSync(STORYBOARDS_PATH, JSON.stringify(data, null, 2));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [action = "list", videoId = "", ...rest] = process.argv.slice(2);
  const getFlag = (name) => {
    const idx = rest.indexOf(name);
    return idx >= 0 && rest[idx + 1] ? rest[idx + 1] : "";
  };
  const data = loadStoryboards();

  if (action === "list") {
    console.log("=== Video Storyboard & Human Script Review Registry ===");
    for (const [id, v] of Object.entries(data.videos)) {
      console.log(
        `  • ${id.padEnd(28)} status=${String(v.reviewStatus).padEnd(18)} theme=${String(v.themeId).padEnd(18)} music=${v.musicPromptId}`
      );
      if (v.reviewNote) console.log(`      reviewNote: ${v.reviewNote}`);
    }
    process.exit(0);
  }

  const entry = data.videos[videoId];
  if (!entry) {
    console.error(`ERROR: Unknown videoId '${videoId}'. Available: ${Object.keys(data.videos).join(", ")}`);
    process.exit(1);
  }

  if (action === "flag") {
    entry.reviewStatus = "needs-human-review";
    entry.flaggedForHumanReview = true;
    entry.reviewNote = getFlag("--note") || "Flagged for human script review & customization";
    entry.updatedAt = new Date().toISOString();
    saveStoryboards(data);
    console.log(`FLAGGED '${videoId}' for human review: ${entry.reviewNote}`);
    process.exit(0);
  }

  if (action === "update") {
    if (getFlag("--script")) entry.narrationScript = getFlag("--script");
    if (getFlag("--theme")) entry.themeId = getFlag("--theme");
    if (getFlag("--music")) entry.musicPromptId = getFlag("--music");
    entry.updatedAt = new Date().toISOString();
    saveStoryboards(data);
    console.log(`UPDATED '${videoId}' storyboard customization.`);
    process.exit(0);
  }

  if (action === "approve") {
    entry.reviewStatus = "approved";
    entry.flaggedForHumanReview = false;
    entry.approvedBy = getFlag("--reviewer") || "operator";
    entry.approvedAt = new Date().toISOString();
    saveStoryboards(data);
    console.log(`APPROVED '${videoId}' by ${entry.approvedBy}. Ready for TTS & Remotion render.`);
    process.exit(0);
  }

  if (action === "check") {
    if (entry.flaggedForHumanReview || entry.reviewStatus === "needs-human-review") {
      console.error(
        `HOLD: '${videoId}' is flagged for human script review (${entry.reviewNote || "customize in plans/storyboards.json"}). Run 'node scripts/script-review.mjs approve ${videoId}' after reviewing.`
      );
      process.exit(2);
    }
    console.log(`PASS: '${videoId}' script status is '${entry.reviewStatus}'.`);
    process.exit(0);
  }
}
