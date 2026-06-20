# Awesome Engineering Resources

A curated study guide and resource collection for engineering students across CS, EE, ME, AI/ML, Robotics, Cybersecurity, and AR/VR/XR. Contains 424+ vetted links across 25 topics and 8 branches, sourced from MIT OCW, Stanford, Coursera, edX, GitHub, and YouTube. Companion web hub at virelity.com/resources.

## Tech Stack

- **Format:** Markdown (primary content)
- **Scripts:** Node.js / ESM (`.mjs` files for generation/sync)
- **Config:** Jekyll (`_config.yml`) for optional static site generation

## Build / Run / Test

```bash
# Generate branch markdown files from data
node scripts/gen-branches.mjs

# Sync data from TypeScript source (if applicable)
node scripts/sync-from-ts.mjs
```

No build or test step is required for the core Markdown content.

## Project Structure

```
README.md              — Main index with table of contents and all top-level sections
branches/              — Per-discipline markdown files
  foundations.md       — Math, problem solving, programming fundamentals
  electrical.md        — Circuits, signals, power, RF, simulation
  computer.md          — Architecture, OS, FPGA, embedded
  ai-ml.md             — Deep learning, LLMs, generative AI
  robotics.md          — Kinematics, ROS, simulation, autonomy
  cybersecurity.md     — Offense, defense, CTFs, pentesting
  mechanical.md        — Dynamics, CAD, CFD, manufacturing
  ar-vr-xr.md          — Unity, Unreal, WebXR, spatial computing
data/                  — Source data files for link generation
assets/                — Images and badges
scripts/               — Node.js generation/sync scripts
  gen-branches.mjs     — Generates branch markdown from data
  sync-from-ts.mjs     — Syncs content from TypeScript source
_config.yml            — Jekyll config for GitHub Pages
```

## Architecture & Key Files

- `README.md` is the canonical entry point — all branches link back to it.
- `branches/` files are the per-discipline resource lists; they may be auto-generated from `data/` via `scripts/gen-branches.mjs`.
- `data/` holds the source-of-truth for links and metadata if scripts are used.

## Conventions & Notes for Agents

- This is primarily a content (Markdown) repository. Most edits are to `.md` files in `branches/` or `README.md`.
- If `branches/` files are auto-generated from `data/`, edit `data/` source files and re-run `node scripts/gen-branches.mjs` rather than editing branch files directly. Verify which approach is used before editing.
- All links should be verified before adding — the repo description states links are "vetted."
- Follow the existing Markdown formatting style: tables for link lists, consistent heading levels, badge at top of README.
- No npm dependencies defined; scripts run with plain Node.js ESM.
- Jekyll front matter is minimal (`_config.yml` is simple); the repo primarily serves as a GitHub-rendered Markdown resource.
