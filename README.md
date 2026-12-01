# PUKAR Copilot — Street Vendor Voice Assistant Demo

A static, frontend-only PPT-style product demo and screen-recording simulator built on the PUKAR visual design system. No backend is required.

## Run Locally

```bash
cd "/Users/midam/Fae/Pukaar final proj"
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Demo Controls

- **Slides (`01` – `08`):** Click slides in the left sidebar or use `←` / `→` arrow keys (`Space` advances).
- **Regional Languages:** Switch between **Hindi (`हिंदी`)**, **Telugu (`తెలుగు`)**, **Bengali (`বাংলা`)**, and **Punjabi (`ਪੰਜਾਬੀ`)** from the left sidebar.
- **Clean Recording View:** Press `H` or click **CLEAN VIEW (H)** in the top bar to hide presenter notes during screen recording.
- **Gemini Voice Clips:** Drop recorded `.mp3` clips in `audio/` (see [audio/README.md](audio/README.md)) or click **ATTACH CLIP** on any slide. If no clip file is present, clicking **PLAY GEMINI VOICE & SYNC** falls back to browser speech preview and still runs all screen animations.
