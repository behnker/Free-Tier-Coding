#!/usr/bin/env node
// scripts/ensure-browser.mjs — Headless Chrome extraction fallback for minimal WSL/Linux hosts without `unzip`
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const remotionDir = path.join(root, "node_modules", ".remotion", "chrome-headless-shell");
const binPath = path.join(remotionDir, "linux64", "chrome-headless-shell-linux64", "chrome-headless-shell");

if (fs.existsSync(binPath)) {
  fs.chmodSync(binPath, 0o755);
  console.log(`==> Remotion headless browser ready: ${binPath}`);
  process.exit(0);
}

console.log("==> Ensuring Remotion browser bundle (with python3 zipfile fallback if `unzip` is absent)...");
try {
  execFileSync("npx", ["remotion", "browser", "ensure"], { cwd: root, stdio: "inherit" });
} catch {
  console.warn("    npx remotion browser ensure exited non-zero; checking cached zip archive...");
}

const candidates = [
  path.join(remotionDir, "chrome-headless-shell-linux64.zip"),
  path.join(remotionDir, "linux64", "chrome-headless-shell-linux64.zip"),
];
const zipFile = candidates.find((p) => fs.existsSync(p));
if (zipFile && !fs.existsSync(binPath)) {
  const outDir = path.join(remotionDir, "linux64");
  fs.mkdirSync(outDir, { recursive: true });
  execFileSync("python3", ["-m", "zipfile", "-e", zipFile, outDir], { stdio: "inherit" });
}

if (fs.existsSync(binPath)) {
  fs.chmodSync(binPath, 0o755);
  console.log(`==> Extracted & marked executable: ${binPath}`);
} else {
  console.warn("==> Warning: chrome-headless-shell binary not yet found; Remotion will download on first render.");
}
