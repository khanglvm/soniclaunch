# SonicLaunch

Studio-mastered launch soundtracks, tactile UI micro-interaction sounds, and a zero-dependency TypeScript Web Audio engine for SaaS products, indie apps, and launch videos.

**[Live Interactive Soundboard & Audio Previews](https://khanglvm.github.io/soniclaunch/)** | **[Free MIT Starter Pack ($0 on Whop)](https://whop.com/khang-le/soniclaunch-free-starter-web-audio-ui-sfx-engine-2-launch-tracks-mit/)** | **[Get the Full Pro Studio Pack ($29 lifetime)](https://whop.com/khang-le/soniclaunch-pro-saas-audio-ui-sound-kit)**

## Why SonicLaunch

- **Zero runtime dependencies**: `engine/soniclaunch.ts` decodes audio buffers directly into `AudioContext` for sub-10ms click latency without HTML `<audio>` lag.
- **Natural feel**: Subtle random pitch micro-jitter keeps repeated clicks and hovers from sounding robotic.
- **Broadcast-ready mastering**: Every soundtrack is loudness-normalized to `-14 LUFS` (YouTube / X / Product Hunt / web standard).
- **No subscriptions**: Buy once for unlimited personal and commercial client releases.

## Quick Start

```ts
import { createSoundKit } from "./engine/soniclaunch";

export const uiSounds = createSoundKit({
  click:   { url: "/audio/click-crisp.mp3", volume: 0.6 },
  tap:     { url: "/audio/click-soft.mp3", volume: 0.55 },
  toggle:  { url: "/audio/toggle-on.mp3", volume: 0.65 },
  copy:    { url: "/audio/copy-confirm.mp3", volume: 0.7 },
  success: { url: "/audio/success-chime.mp3", volume: 0.75 },
});

await uiSounds.preload();
button.addEventListener("click", () => uiSounds.play("click"));
```

## Lite Edition (Included in This Repository — Free, MIT)

- `engine/soniclaunch.ts` — Full zero-dependency TypeScript Web Audio engine
- 2 full-length launch soundtracks (MP3 320k, `-14 LUFS`):
  - `01-kinetic-launch.mp3` (118 BPM, Product Launch)
  - `04-glass-focus.mp3` (88 BPM, Deep Focus)
- 6 core UI micro-interaction SFX (MP3):
  - `click-crisp`, `click-soft`, `hover-tick`, `toggle-on`, `copy-confirm`, `success-chime`

## Pro Studio Pack ($29 one-time)

Get the complete commercial studio archive on Whop: **[Get Pro Pack ($29)](https://whop.com/khang-le/soniclaunch-pro-saas-audio-ui-sound-kit)**

**Bundle & Save $13:** Pair SonicLaunch Pro with **[ShaderLoop Pro](https://khanglvm.github.io/shaderloop/)** (12 loop-exact 4K/60fps GPU hero backgrounds + React/vanilla player) in the **[DevCraft Studio Bundle ($45 one-time)](https://whop.com/khang-le/devcraft-studio-bundle-soniclaunch-pro-shaderloop-pro/)**.

- **12 full-length studio soundtracks** in both 44.1 kHz WAV masters and 320k MP3 (`-14 LUFS`) across 4 moods (Product Launch, Deep Focus, AI & Future Tech, Founder Story)
- **18 UI micro-interaction SFX** in both WAV and MP3 (clicks, toggles, switches, tabs, modal whooshes, payment ka-ching, toasts, errors, notifications, drag-drop, AI completion sparkle)
- **Commercial Lifetime License** covering unlimited personal and client software, SaaS apps, websites, podcasts, and launch trailers

## Production Transparency

The studio soundtracks were created with Google Lyria 3.5 and mastered to `-14 LUFS` with FFmpeg. All UI micro-interaction sounds were synthesized programmatically via custom Python DSP. The TypeScript engine and interactive soundboard were built specifically for modern web apps.

Built by [Khang](https://khangle.dev).

---

### More Creator & Developer Kits
- **[DevCraft Studio Bundle ($45, save $13)](https://whop.com/khang-le/devcraft-studio-bundle-soniclaunch-pro-shaderloop-pro/)** - SonicLaunch Pro + ShaderLoop Pro combined
- **[3D Creator Studio Bundle ($59, save $28)](https://whop.com/khang-le/3d-creator-studio-bundle-studiolume-terrakit-formaprops/)** - StudioLume Pro + TerraKit Pro + FormaProps Pro together
- **[ShaderLoop](https://khanglvm.github.io/shaderloop/)** - 12 loop-exact 4K/60fps GPU hero backgrounds + React/vanilla player
- **[ClipVault](https://khanglvm.github.io/clipvault/)** - 36 UCS v8.2 48kHz/24-bit editing SFX + 12 Content-ID-safe music beds
- **[StudioLume](https://khanglvm.github.io/studiolume/)** - 24 GPU-rendered 4K Radiance 32-bit `.hdr` studio lighting domes for Blender Cycles, Three.js & R3F
- **[TerraKit](https://khanglvm.github.io/terrakit/)** - 12 hydraulically eroded 16-bit terrain heightmaps & RGBA splatmaps for UE5, Unity, Godot & Blender
- **[FormaProps](https://khanglvm.github.io/formaprops/)** - 16 watertight parametric hard-surface 3D props (GLB, FBX, OBJ, STL, `.blend`, `.forma`)
- **[AtelierPrint Vol. 1](https://khanglvm.github.io/atelierprint/)** - 6 minimalist architectural wall art prints at true 300 DPI across 5 frame ratios
