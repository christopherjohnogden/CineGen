# CINEGEN

A professional video editor with AI built in. Multi-track timeline, node-based generation workflows, and an integrated LLM assistant that can search your project, answer questions, and make edits for you. 50+ AI models for image, video, and audio generation.

This is an open-source project and actively evolving. Fork it, request features, report bugs, or contribute directly — all are welcome. If you have ideas for how to make this better, [open an issue](https://github.com/christopherjohnogden/CineGen/issues).

![Electron](https://img.shields.io/badge/Electron-35-47848F?logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Screenshots

### Project Manager

![Project Manager](screenshots/project_manager.png)

### Elements

Reusable media libraries for characters, locations, props, and vehicles. Upload reference images to maintain visual consistency across shots.

![Element Create](screenshots/element_create.png)

![Element New](screenshots/element_new.png)

![Elements](screenshots/elements.png)

### Spaces — Node-Based Workflow Editor

Build AI generation pipelines by connecting nodes on a canvas. 50+ models across image, video, and audio.

![Spaces](screenshots/spaces.png)

### Spaces — Timeline Preview

Preview and arrange generated clips directly from the workflow canvas.

![Spaces Timeline](screenshots/spaces_timeline.png)

### Spaces — SAM3 Cloud Segmentation

Segment objects from images with text, click, or box prompts. Red overlay, white-on-black, and cutout preview modes.

![SAM3 Segmentation](screenshots/spaces_sam3_2.png)

### Director

Turn a script or idea into a production record: breakdown, Elements, provider-ready shotlists, isolate-to-full or isolate-to-native regeneration, and takes filed under Scene / Clip / Variant folders in the Edit media pool.

### Edit — Dual Viewer

Multi-track NLE with source and timeline viewers, transport controls, and waveform display.

![Edit Single Viewer](screenshots/edit_single%20viewer.png)

![Edit Dual Viewer](screenshots/edit_dual%20viewer.png)

### Edit — AI-Tools

AI-powered editing tools built directly into the timeline — fill gaps between clips with generated footage, extend clips in either direction, generate music from video context, and auto-mask objects with SAM3.

![Fill Gap](screenshots/edit_music.png)
![Fill Gap](screenshots/edit_fill_gap.png)
![Fill Gap](screenshots/edit_extend.png)
![Fill Gap](screenshots/edit_mask.png)

### LLM Chat

Context-aware AI assistant for editorial workflow — cut planning, pacing suggestions, and scene analysis.

![LLM Chat](screenshots/LLM.png)

---

## Features

### Elements

Reusable media libraries for characters, locations, props, and vehicles. Each element stores multiple reference images to maintain visual consistency across every shot in your project.

- **4 categories** — Characters, Locations, Props, Vehicles
- **7 AI-generated reference panels per element** — each category has purpose-built angles (front, profile, back, detail, etc.) so models see your subject from every perspective
- **Consistency engine** — the first generated panel becomes the reference for all subsequent panels, keeping the look locked in
- **Hybrid workflow** — mix uploaded reference photos with AI-generated panels in the same element
- **Per-panel regeneration** — regenerate any single panel without rebuilding the entire element
- Type `@` in any prompt node to reference elements by name — their images are automatically included when generating

### Spaces — Node-Based Workflow Editor

A full-canvas node editor (React Flow) for building AI generation pipelines. Press **Space** to open the command palette.

- **50+ AI models** across image, video, audio, and image-editing categories
- **Image models** — FLUX Dev, FLUX 2 Max, Fast SDXL, SD3 Medium, Nano Banana Pro, Flux Kontext, Flux 2 Pro, GPT-4o Image
- **Video models** — Kling 3.0, LTX 2.3, Veo 3.1, Runway Gen-4, Sora 2, MiniMax, Wan 2.6 Flash
- **Audio** — ElevenLabs Music, Suno Music
- **Utility nodes** — Prompt, Multi Prompt, Element, Composition Plan, File Picker, Music Prompt, Asset Output
- **Storyboarder node** — describe a scene and an LLM (Gemini, Claude, GPT-4.1, Llama 4) breaks it into 3–12 sequential shots with camera prompts, dialogue, and negative prompts. Optionally generate video for each shot and import the entire sequence to the timeline in one click
- **Shot Board node** — 9-cell grid of camera angles (wide, close-up, over-shoulder, etc.) generated from a single reference image for rapid character coverage
- **Composition Plan node** — multi-section music scoring with per-section style tags, duration, lyrics, and global style overrides
- **SAM3 segmentation** — segment objects from generated images with text, click, or box prompts. Red overlay, white-on-black, and cutout preview modes
- **Built-in timeline** — preview and arrange generated clips directly on the canvas, then import to the full editor
- Connect nodes with edges, configure parameters in the inspector, and run the entire workflow or individual nodes
- History, search, and workflow save/load panels in the toolbar

### Director

A production page between Spaces and Edit. Paste or **upload a script**, set clip length (10 / 15 / 20 / 30s), and build a look bible before anything mutates the project.

- **Script** — paste or upload `.txt`, `.md`, `.fountain`, or Final Draft `.fdx`
- **Look bible** — Seedance genre, film-reference chips, mood-board stills; Look notes fill from those refs and stay editable, or **Rewrite with LLM** to expand them
- **LLM** — pick Claude, Codex, or Gemini CLI in the Director toolbar for breakdown, shotlist, look bible, and rewrite
- **Breakdown** — scenes plus characters, locations, props, and vehicles with `@Tags`; match existing Elements or create missing ones
- **Shotlist** — timed beats in Seedance heading grammar; isolate one shot as a 20s hold or its native 5–8s length without making a second clip
- **Generate** — Topview AI is the default video provider; switch between Topview MCP, Higgsfield Seedance 2.5, Artlist MCP, or a RunPod LTX-2.5 session in Settings. Full or isolated takes land in nested Edit media-pool folders named like `1A · T03`
- **Element-aware Topview renders** — tagged character, location, prop, vehicle, framing, and staging stills are uploaded as named omni references; finished generations are saved to the connected Topview board
- **Notes** — rewrite the active variant from director notes with Keep / Discard

### Edit — Non-Linear Editor

A multi-track timeline with dual source/timeline viewers, transport controls, and a collapsible media pool.

- Drag-and-drop clips from generated assets or imported media
- **10 editing tools** — Select, Blade (cut at cursor), Ripple Trim, Roll Trim, Slip, Slide, Music, Fill Gap, Extend, and Mask
- Trim (in/out points), split at playhead, speed adjustment (0.1x–2x)
- Volume, opacity, and horizontal/vertical flip per clip
- Keyframe animation for opacity and volume with per-clip keyframe tracks
- Transitions (dissolve, fade to/from black)
- Track management — add, delete, reorder, mute, solo, lock
- Audio waveform visualization on audio tracks
- **Source viewer** — frame-accurate scrubbing with integrated SAM3 masking tool and proxy toggle
- **Fill Gap** — AI generates new footage to bridge two clips using adjacent frame context (Kling 3.0)
- **Extend** — lengthen a clip before or after using 9 video models with automatic frame extraction from adjacent clips
- **Music generation** — genre, mood, style, and tempo presets with auto-prompt from extracted video frames. Instrumental toggle and duration snapping
- **Audio sync** — align audio to video automatically, with batch sync for multiple clips
- **Proxy playback** — toggle draft-quality playback for smoother editing on large projects
- Multiple timeline tabs — work on different edits of the same project simultaneously

### LLM Chat

Context-aware AI assistant with full knowledge of your project — assets, timelines, transcripts, and elements. The Assistant also attaches canvas image previews and three timestamped frames per video to visual-capable providers. It prioritizes named/selected nodes and their inputs, includes up to six media references per message, and explicitly marks unavailable or omitted media. Video frames do not include audio or continuous playback. Previews are prepared per message and are not stored in chat history.

- **Ask mode** — project-aware Q&A for notes, summaries, prompt ideas, and production questions
- **Search mode** — find quotes, mentions, assets, and timeline moments with clickable citations that jump to the source
- **Cut mode** — propose transcript-driven selects and rough cuts, preview them, then apply as a new timeline
- **Timeline mode** — reason about clip structure, trims, tracks, pacing, and suggest specific edits
- `@` mention assets or timelines inline to give the LLM precise context
- Clickable timestamp citations in responses — click to jump directly to that moment in the editor
- Cloud providers (Google Gemini, OpenAI, Anthropic via fal.ai) or local inference via Ollama
- Token usage and cost tracking per session

### Export

Renders the timeline to MP4 using FFmpeg.

- Resolution presets — 720p (Draft), 1080p (Standard), 4K (High Quality)
- Frame rate options — 24, 30, 60 fps
- Configurable aspect ratio — 16:9, 4:3, 21:9, 1:1, 9:16
- Real-time encoding progress with output file size tracking

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop | Electron 35 |
| Frontend | React 19 + TypeScript 5.9 |
| Build | Vite 6 + vite-plugin-electron |
| Node Editor | @xyflow/react (React Flow) |
| Database | SQLite via better-sqlite3 |
| Media | FFmpeg + FFprobe (static binaries) |
| AI Providers | Topview MCP, Higgsfield, Artlist MCP, fal.ai, kie.ai, RunPod, Ollama (local) |
| Validation | Zod |
| Testing | Vitest + Testing Library |
| Styling | Vanilla CSS (dark theme) |
| Native | Custom AVFoundation bindings (macOS) |

---

## Getting Started

### Prerequisites

- **Node.js 18+**
- **macOS 10.15+** (required for the native AVFoundation module)
- **Python 3.10+** (optional — only needed for local model runners)

### Installation

```bash
git clone https://github.com/christopherjohnogden/CineGen.git
cd CineGen

npm install
```

### Development

```bash
npm run dev
```

This builds the native AVFoundation module and starts the Vite dev server with Electron. The app opens automatically.

Development uses `http://localhost:5173` and keeps its browser session in `CineGen/dev-browser-session` inside the system application-support folder. Sign in to Cloud once in the dev app's project picker; that session is reused after restarting dev. The installed app and your regular browser have separate sign-ins. If port 5173 is already in use, stop the other dev server before starting again.

### Cloud media previews

The storage bucket needs CORS enabled for the assistant to read image pixels and extract video frames. An image can display in a node thumbnail while pixel extraction fails because the download response lacks CORS headers. The bucket configuration is tracked in [`storage.cors.json`](storage.cors.json):

```bash
gcloud storage buckets update gs://cinegen-734ba.firebasestorage.app --cors-file=storage.cors.json
```

This follows [Firebase's browser-download CORS configuration](https://firebase.google.com/docs/storage/web/download-files#cors_configuration), with GET/HEAD reads permitted across origins, including the installed app's opaque `file:` origin and local development ports. It does not grant storage permissions, change Firebase rules, or enable uploads. Firebase rules deployment does not apply this bucket setting; apply it separately when provisioning a bucket. The live CineGen bucket was updated on September 11, 2026.

### Production Build

```bash
# Build the app
npm run build

# Package as DMG/ZIP (macOS)
npm run package
```

The packaged output goes to the `release/` directory.

### Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Build native module + start dev server |
| `npm run build` | Production build |
| `npm run build:native` | Rebuild the AVFoundation native module |
| `npm run preview` | Build and launch the packaged app |
| `npm run package` | Create distributable DMG/ZIP |
| `npm run screenshots` | Capture app screenshots for docs |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |

### Web development

The near-parity browser build reuses the editor, timeline, workflow, and project UI in `src/`, so shared UI changes flow to both Electron and web. Its server and data directory are separate from the desktop app.

```bash
npm --prefix web install
npm --prefix web run dev
```

Open `http://localhost:5174`. See the [CineGen Web guide](web/README.md) for production commands, tests, environment variables, capability fallbacks, data isolation, and deployment security notes. The desktop commands above are unchanged.

### Hosted Codex Site

The `site/` package wraps the same shared CineGen editor for Codex Sites. It uses hosted project and media storage while leaving Electron and the localhost server untouched.

```bash
npm --prefix site install
npm --prefix site run dev
```

See the [CineGen Cloud Site guide](site/README.md) for its storage model, commands, and the desktop-only capabilities that need a separate compute service.

---

## API Keys

CineGen does **not** ship with any API keys. Keys and account connections are configured in-app through Settings and stored locally or encrypted on the CineGen web server. They are only sent to the provider being called.

| Provider | What It Enables | Where to Get a Key |
|----------|----------------|-------------------|
| [fal.ai](https://fal.ai) | Image generation (FLUX, SDXL, SD3), video generation (Kling, LTX, MiniMax, Sora), audio, cloud transcription | [fal.ai/dashboard](https://fal.ai/dashboard/keys) |
| [kie.ai](https://kie.ai) | Runway Gen-4, Veo 3.1, Flux 2 Pro, GPT-4o Image, Wan 2.6, Suno Music | [kie.ai](https://kie.ai) |
| [RunPod](https://runpod.io) | GPU pods, LTX-2.5 sessions, and custom model endpoints | [RunPod credentials](https://docs.runpod.io/get-started/credentials) |
| [Ollama](https://ollama.com) | Local LLM inference (no key needed — just install and run) | [ollama.com/download](https://ollama.com/download) |
| [Topview MCP](https://www.topview.ai/mcp) | Default Director video generation with live model selection, element references, and results saved to a Topview board | Connect your Topview account in CineGen Settings |
| [Artlist MCP](https://artlist.io/mcp) | Director video generation using Artlist AI credits and element reference stills | Connect your Artlist account in CineGen Settings; hosted web needs an HTTPS client-metadata URL or Artlist-issued client ID |

Open the app and go to **Settings** to connect an account or add the keys you want to use. Everything else still works without unconfigured providers.

**RunPod security update.** Earlier builds included the RunPod API key in request URLs when controlling pods or managing temporary session secrets. Those URLs may appear in request logs. If you used either feature, update CineGen, [create a replacement key](https://docs.runpod.io/get-started/credentials#create-an-api-key), update Settings and any other apps using the key, then [revoke the old key](https://docs.runpod.io/get-started/credentials#delete-an-api-key). CineGen now sends the key in the authorization header for [RunPod REST v2](https://docs.runpod.io/api-reference-v2/migrate-from-v1).

---

## Local Model Runners (Optional)

CineGen can run certain AI models locally via Python scripts. These are entirely optional and require separate setup:

| Model | Purpose | Setup Path |
|-------|---------|-----------|
| WhisperX | Fast transcription + diarization | Separate Python venv |
| Faster-Whisper | Lightweight transcription | Separate Python venv |
| SAM3 | Segment Anything — object masking | Separate Python venv |
| Layer Decompose | Scene decomposition into layers | Separate Python venv |
| LTX | Local text-to-video | Separate Python venv |

Each local model runner is an independent Python project. See the `scripts/` directory for the wrapper scripts. Local model paths are configurable in the app settings.

---

## Project Structure

```
electron/                        Electron main process
  main.ts                        App entry, window management
  preload.ts                     Context bridge API
  db/                            SQLite database layer
  ipc/                           IPC handlers (workflows, media, export, LLM, etc.)
  workers/                       Async media processing thread

src/                             React frontend
  components/
    home/                        Project manager
    workspace/                   Main workspace (tab routing, state)
    create/                      Workflow editor + node components
    edit/                        Timeline NLE + preview monitor
    export/                      Export settings + progress
    llm/                         LLM chat interface
    elements/                    Character/location/prop libraries
    settings/                    API key configuration
  lib/
    fal/                         fal.ai model registry + API client
    kie/                         kie.ai model registry
    llm/                         LLM utilities
    editor/                      Timeline operations (trim, split, duration)
    workflows/                   Workflow execution engine
    vision/                      Vision model operations
    utils/                       Helpers (ID generation, API keys, file URLs)
    validation/                  Zod schemas
  types/                         TypeScript type definitions

native/                          Native C++ modules
  avfoundation/                  macOS video acceleration (node-gyp)

scripts/                         Build scripts + Python model wrappers
vendor/                          External binaries (fpcalc)
build/                           App icons + resources
```

---

## Data Storage

Projects are stored as SQLite databases in your app data directory:

- **macOS**: `~/Library/Application Support/CineGen/projects/{projectId}/project.db`

Each project database contains tables for assets, timelines, tracks, clips, keyframes, transitions, workflow state, elements, cache metadata, and export jobs.

---

## Architecture Notes

- **IPC-first**: All heavy lifting (AI calls, FFmpeg, database) runs in the Electron main process. The renderer delegates via IPC.
- **Workflow DAG**: The node editor produces a directed acyclic graph. Workflows execute via topological sort.
- **API keys stay local**: Keys are stored in the app's local storage and only sent directly to the provider APIs.
- **Native video acceleration**: Custom AVFoundation bindings provide hardware-accelerated playback on macOS with Metal GPU support.
- **Worker threads**: Media processing (thumbnails, waveforms, proxies) runs in a dedicated worker thread to keep the UI responsive.

---

## Contributing

Contributions are welcome. Please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## License

MIT
