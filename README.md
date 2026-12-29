# aara — ARUVI-style saree website (working build)

**Short answer to "idhu possible-ah?": Aama, possible. Idhu dhaan andha build.**

Ithu [`alagappan567/aruvi-saree`](https://github.com/alagappan567/aruvi-saree)
repo-la avar kodutha `prompts.md` + `pseudocode.md` + `how-we-made.md` vachu
thirumba build panna oru working one-page silk saree website.
Full check: see **[BUILD_NOTES.md](BUILD_NOTES.md)** (Tanglish-la clear-a
ezhudhirukku — possible-ah, enna pannen, video epdi generate pannen nu).

## Sections (prompts order)

Opening stitched logo → floating menu → hanging silk hero (8 silks) →
six curtained moods → Try the Look → one endless saree → forever saree
filters → The Rack → **Silk in motion (AI-generated films, animated WebP)** →
bridal lamps → The Loom (weave your own) → footer, plus one global bag/wishlist.

## Run

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Static only (HTML/CSS/JS, no build step) — deploy direct to Vercel.

## Assets generated in this workspace

- `assets/*.jpg` — 5 AI-generated saree photos
- `assets/videos/*.mp4` — 6 generated MP4 motion films (with music) made from those photos
- `optimized/*.jpg` — resized versions used by the page

ARUVI is a demo brand; names/prices/history made up for this build.
