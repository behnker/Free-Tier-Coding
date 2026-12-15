// src/templates/music-prompts.ts — Curated Suno / Udio Music Styling Prompts Paired to Video Templates
import { BrandThemeId } from "./themes";

export interface MusicStylePrompt {
  id: string;
  title: string;
  pairedTheme: BrandThemeId;
  useCase: string;
  bpm: number;
  musicalKey: string;
  duckingUnderVoDb: number;
  sunoPrompt: string;
  negativeTags: string;
  beatReactivityPreset: {
    bassGain: number;
    flowSpeed: number;
    glowIntensity: number;
    particleCount: number;
  };
}

export const MUSIC_STYLE_PROMPTS: MusicStylePrompt[] = [
  {
    id: "steampunk-gqom-pulse",
    title: "Steampunk Gqom Brass & Sub-Bass Engine",
    pairedTheme: "steampunk-glass",
    useCase: "Product Explainers & Engineering Demos (PROBE gqom-recipe uthayela)",
    bpm: 124,
    musicalKey: "F Minor",
    duckingUnderVoDb: -16.5,
    sunoPrompt:
      "Instrumental South African Gqom fused with precision clockwork steampunk percussion, deep syncopated log-drum sub-bass, warm muted brass swells, crisp metallic hi-hats, driving hypnotic 124 BPM groove, clean midrange pocket for voiceover",
    negativeTags: "vocals, screaming, harsh distortion, muddy midrange",
    beatReactivityPreset: { bassGain: 1.35, flowSpeed: 1.1, glowIntensity: 0.85, particleCount: 48 },
  },
  {
    id: "executive-minimal-pulse",
    title: "Executive Architecture Piano & Warm Analog Pulse",
    pairedTheme: "executive-minimal",
    useCase: "CEO & Boardroom Briefings (Nexite.io Executive Introduction)",
    bpm: 102,
    musicalKey: "D Minor",
    duckingUnderVoDb: -19.0,
    sunoPrompt:
      "Sophisticated instrumental minimal tech-orchestral score, warm felt piano motifs, subtle analog Moog pulse, soft pizzicato strings, confident modern enterprise clarity, 102 BPM, spacious mix for executive narration",
    negativeTags: "lyrics, aggressive drums, EDM drops, lo-fi crackle",
    beatReactivityPreset: { bassGain: 0.8, flowSpeed: 0.7, glowIntensity: 0.55, particleCount: 28 },
  },
  {
    id: "kinetic-feature-launch",
    title: "Kinetic Feature Launch & Keynote Horizon",
    pairedTheme: "neon-launch",
    useCase: "Marketing Videos Launching a New Concept, Feature, or Technology",
    bpm: 128,
    musicalKey: "A Minor",
    duckingUnderVoDb: -16.0,
    sunoPrompt:
      "Uplifting keynote product-launch electronic score, crisp arpeggiated analog synths, punchy tight kick drum, soaring cinematic brass-pad crescendo at 30 seconds, energetic 128 BPM innovation anthem, instrumental only",
    negativeTags: "vocals, heavy metal guitars, slow ambient drone",
    beatReactivityPreset: { bassGain: 1.45, flowSpeed: 1.35, glowIntensity: 0.95, particleCount: 64 },
  },
  {
    id: "aurora-relaxing-flow",
    title: "Aurora Silk — Meditative Beat-Synced Ambient Flow",
    pairedTheme: "aurora-zen",
    useCase: "Relaxing Abstract Audio-Reactive Music Videos",
    bpm: 84,
    musicalKey: "E-flat Major",
    duckingUnderVoDb: -6.0,
    sunoPrompt:
      "Hypnotic relaxing ambient downtempo electronic, warm Rhodes electric piano, deep velvety sub-bass swells, organic marimba harmonics, gentle 84 BPM breathing pulse, lush stereo reverb tail, calming meditative flow",
    negativeTags: "harsh snares, vocals, abrupt tempo shifts, industrial noise",
    beatReactivityPreset: { bassGain: 1.15, flowSpeed: 0.65, glowIntensity: 0.9, particleCount: 56 },
  },
  {
    id: "character-afrotech-cinema",
    title: "Character Storyline Afro-Tech & Cinematic Brass",
    pairedTheme: "steampunk-glass",
    useCase: "Animated & Real-Life Character Music Videos",
    bpm: 120,
    musicalKey: "C Minor",
    duckingUnderVoDb: -8.0,
    sunoPrompt:
      "Cinematic Afro-tech rhythmic anthem, expressive melodic synth lead, rolling polyrhythmic percussion, warm cello and French horn counter-melody, 120 BPM dramatic storytelling arc for character animation",
    negativeTags: "spoken word, clipping distortion, monotonous loop",
    beatReactivityPreset: { bassGain: 1.4, flowSpeed: 1.2, glowIntensity: 0.9, particleCount: 60 },
  },
  {
    id: "daylight-academy-lofi",
    title: "Drafting Room Acoustic & Warm Modular Study",
    pairedTheme: "daylight-editorial",
    useCase: "Step-by-Step Setup Tutorials & Walkthroughs",
    bpm: 94,
    musicalKey: "G Major",
    duckingUnderVoDb: -18.5,
    sunoPrompt:
      "Warm friendly tutorial background instrumental, clean fingerpicked acoustic guitar layered with soft modular marimba and light brushed drums, 94 BPM encouraging study atmosphere, crystal clear vocal pocket",
    negativeTags: "vocals, vinyl hiss, heavy sub-bass, dramatic hits",
    beatReactivityPreset: { bassGain: 0.75, flowSpeed: 0.6, glowIntensity: 0.45, particleCount: 24 },
  },
];
