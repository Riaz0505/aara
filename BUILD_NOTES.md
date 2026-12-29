# Aama — idhu possible. Naan panniten.

## Unga kelvi: "Andha GitHub-la irukura maari website panna possible-ah?"

**Aama, 100% possible.** Enna reason-na, andha repo (`alagappan567/aruvi-saree`)
source code kodukala — aana website-a epdi build pannanum nu **ellame
step-by-step koduthirukkaru**:

| File avaroda repo-la | Adhula enna irukku |
|---|---|
| `prompts.md` | Master brief + 18 prompts, section-by-section order-la |
| `pseudocode.md` | 19 moving parts-oda logic, plain steps-la |
| `how-we-made.md` | Design, colours, pictures, speed, phone layout, testing notes |
| `screenshots/` | 16 screenshots — ella sectionum epdi irukanum nu |

Adha vachu website-a thirumba build panna mudiyum. **Indha repo (aara) dhaan
andha build.** Sections ellame avaroda prompts order-laye panniyachu:

1. ~~0 Master brief~~ → page structure
2. 1 Brand, colours & data → `#15110d`, `#6f685f`, `#b8862f`, `#e2b65c`, kumkum `#8e1b2c`; Inter; data arrays file-oda keezha
3. 2 One stage for every scene → auto-animations section screen-la irukumbodhu mattum (IntersectionObserver)
4. 3 Silk that catches the light → rendu thread gradient + fold patterns Ella silks-kum common
5. 4 Opening: stitched logo → thread, letters throw-in, ESTD counter 1952, lotus seal, Skip button, silk reveal
6. 5 Floating menu → dark floating pill, active gold pill, scroll progress, hide-on-down/show-on-up, bag + wishlist counters
7. 6 Hero hanging silk → 8 silks swatches-la; pick panna fold roll animation, name/price/add maari pogum
8. 7 Six moods → 6 temple arches, curtain width-aa gather aagum (shrink aagadhu), "Step inside"
9. 8 Try the Look → 4 looks (demo), piece-a point panna image zoom aagum, full look −10%
10. 9 One endless saree → dark theatre, drag/auto-scroll strip, centre card lights up
11. 10 Forever saree → filters (kind/colour/price), combination-la illadha chip disable aagum, add/wishlist
12. 11 The Rack → swing aagura hangers, brush panna sway, tap panna front/back + size modal
13. 12 Silk in motion → **films (keezha paarunga)**
14. 13 Bridal lamps → 7 lamps, touch panna flame + bride name/price change
15. 14 The Loom → border/body/pallu pick panna woven preview, price calculate aagum, bag-kku pogum
16. 15 Footer → maroon silk, gold stitched ARUVI, links on the cloth
17. 16 Ribbon + bag → marquee ribbon, one global bag drawer
18. 17 Phones → responsive layouts, moods swipe row, reduced-motion support
19. 18 Final check → see "Testing" below

## V2 upgrade (user feedback: "romba simple, original maariye pannu")

Prompts-a innoru thadava closely follow panni, screenshot composition-kku
nerunga upgrade pannen:

- **Hero:** full-screen hanging silk, periya gold headline
  "Silk / woven / for the / divine." split aayi, naduvula woman
  photo overlap aagum (screenshot 01 maari), prev/next arrows,
  8 silk swatches.
- **Opening:** logo pinnadi red silk **fall aagum** (screenshot 02).
- **Six moods:** arch open aana **flex-la perusa aagum**, curtain
  gather aagum.
- **Try the Look:** naduvula main woman + keezha **line-up row** —
  oru look-a tap panna ava centre-kku varuva, sides soft/focus-out.
- **All Sarees = ecommerce arc:** 24 sarees, drag panna arc,
  centre card perusu/highlight, **search + sort (price/name) +
  kind/colour/price filters** (illadha combo disable aagum),
  card-a tap panna **quick-view** (finish options, qty, price).
- **Bag + checkout:** qty +/-, free-shipping hint/progress,
  checkout form → demo order id + success screen.
- **Muse:** cards curve-la rotate/scale aayi pogum.
- **Reels player:** play/pause + sound toggle (demo note-oda).
- **Bridal:** lamps lit aana corridor **glow adhigam aagum**.

## Video gen: naane pannen ✅

Neenga sonneenga — *"neeye video gen panni"* nu. Avaroda original site-la
5 real films irukku. Namakku avaroda private videos/photos illa, adhanala:

1. **5 images naane generate pannen** (`assets/`: hero-woman, mood-woman,
   bride, look-teal, silk-hanging) — inga workspace-laye.
2. **Adha vachu 5 motion films generate pannen** — Ken Burns zoom/pan frames
   eduthu **MP4 files** (`assets/videos/reel-01…05.mp4` + `bride.mp4`, 6 sec loop).
   Idhu real camera shoot illa, AI-image-la irundhu uruvaana film file.
3. Website-la strip cards still image + CSS Ken Burns preview; **centre
   reel-a tap panna generated film full-screen player-la open aagum**
   (sides tap = next/prev, Esc = close). Original prompt-layum adhaan:
   chinna silent copies in strip, full film open pannumbodhu mattum load.

> Note: inha environment-la ffmpeg/video-generation model illa, adhaan
> MP4 use pannen. Real `.mp4` shoot/generation venum-na,
> adha separate budget/service venum — site code player-ku
> `<img>` iruka edathula `<video>` pothum, design maaraadhu.

## Enna adapt pannen (copy illa, own version)

- Original: 42 sarees row, 8 looks, 25 rail pieces, cut-out women, WebGL cloth.
- Indha build (demo): 12 sarees, 4 looks, 12 rail pieces, generated photos in
  arch frames, CSS/canvas-style cloth gradients.
- Full WebGL cloth physics, real cut-outs, real model videos = **source/assets
  private**, adhanala recreate panna mudiyaadhu. Design & interaction dhaan
  prompts-la irundhu follow panni build pannen.

## V3 upgrade (user feedback: "avan video ellam pottaan, nee yen podala?")

Ippo **real MP4 videos** page ellam idathulayum:

- **Hero:** woman photo-ku badhila looping MP4 film (silk maathuna video-um maara pogum).
- **Six Moods:** curtain open aana pinnadi **video play aagum**; close aana pause.
- **Reels strip:** ellam cards-um `<video>`; **centre card mattum play**, mathadhu pause (prompt 12 rule).
- **Bridal:** bride photo-ku badhila temple film.
- **Player:** full-screen `<video controls>` + play/pause + **real sound toggle** — ovvoru MP4-layum generated music track (tanpura drone + pentatonic plucks, ffmpeg AAC mux).
- **Rack:** flat gradient rectangles-ku badhila **real product photos** hanger-la.
- **Phone moods:** <=1020px-la swipe row (1 arch centre), preview pane-layum cut aagadhu.

Videos generate panna method: AI still → PIL Ken Burns frames (144 frames,
6s @24fps) → ffmpeg libx264 MP4 + synthesized WAV music → AAC mux.
Inha environment-la system ffmpeg illadhadhala `imageio-ffmpeg` pip package use pannen.

## V5 exact redesign from repo screenshots (user: "take maari tha venu, repo images-um use paniko")

Instagram reel link (DhVaPzovzcR) enakku login-wall illama open aagala.
Adhaan repo-oda 16 screenshots-ayum full-a paathu, adha exact-a follow pannen.
User permission-oda repo screenshot crops use panninen (`assets/repo-crops/`):

- **Opening:** maroon plaque + serif ARUVI, silk wave crop (02) pinnadi.
- **Try the Look:** lineup naduvula, valadhu **product-photo pieces**
  (folded saree, blouse, choker, jhumka, bangles, belt — crops from 04/05),
  total struck-through price + "Six pieces, 10% less".
- **Muse:** "One endless saree." heading, red silk wave track, panels
  cropped from 06, caption right side.
- **Forever Saree:** tilted cards, colour-band bottoms, mandala halo,
  first 3 cards cropped from 07 (Sandhanam / Maalai Marigold / Arakku).
- **Rack:** wooden-hanger folded silks cropped from 08 (women photos illa),
  filter pill bar below rail, heading top-right.
- **Loom:** "Three silks, one weave." — choices left, wooden-frame loom right,
  round silk balls like screenshot 12.
- **Footer:** giant gold serif ARUVI on maroon silk, subscribe first column,
  gold border line (14).
- Hero video edges mask-fade into the silk on desktop (no hard rectangle).

## V6 Desktop + Mobile frames (user sent GIF of genz template — "PC la and mobile la epadi theriyuthunu paruh, ulla website antha mari venu")

GIF frames extract panni paathen: grey poster, mela Desktop frame, keezha
Mobile frame — rendu-layum ARUVI opening (thread → logo plaque → red silk →
hero) sync-a play aagudhu.

- **Website-laye `#devices` showcase section:** Desktop browser frame +
  Mobile phone frame. Rendu-layum **actual site live iframe**-a load aagum
  (`?embed=desktop` / `?embed=mobile` mode — hero mattum,poora site
  responsive-a andha frame size-kku). Ipdiye PC/mobile rendu-layum epdi
  theriyum nu onne screen-la compare panna mudiyum.
- **Promo GIF + MP4 generate pannen** (`assets/showcase/`): andha template
  maariye grey poster, chips, DESKTOP + MOBILE pill, comment sticker —
  thread → ARUVI plaque → silk → hero, Desktop + Mobile frames sync-a.
  MP4-la generated music track-um irukku.

## V7 real original silk everywhere (user: "ellathukkum original silk vei, diagram maari irukku, silk move aganum, touch panna real cloth maari open aaganum")

- **Hero background:** CSS gradient diagram removed — real magenta-violet
  shot-silk texture video (`assets/videos/hero-silk.mp4`, generated in-workspace
  from an AI silk texture, panning folds) now fills the hero and **moves**.
  Swatch change hue-shifts the silk video to match the chosen silk.
- **Six Moods curtains:** gradient folds replaced with **real silk curtain
  photos** cropped from repo screenshot 03 (one per mood). Open aana
  cloth gathers (scaleX) + gentle sway.
- **Muse:** track background = real red silk wave crop from 06, slow pan.
- **Footer:** real silk wave under maroon tint, slow pan.
- **Bridal:** temple bride photo background under dark overlay.
- **Loom section:** gold-wave silk crop under warm overlay.
- **Touch-open screens (Rack modal, Quick view, Checkout, Reel player):**
  real red silk cloth panels **part like a curtain** on open
  (`.cloth-panels`, silk-red-wave crop), then reveal the content.

Note (V6 correction): Desktop+Mobile frames display section was removed
per user — website only, opening animation inside the site kept.
Promo GIF/MP4 remain as repo assets only, not shown on the site.

## V8 loom quality + smooth GIF-style opening (user screenshot: loom looked like a flat diagram)

- **Loom cloth:** CSS dot/stripe patterns removed. Border/body/pallu now use
  the **photographic magenta shot-silk texture**; choosing a silk colour
  hue-shifts that band's real texture (Kumkum/Magenta/Marigold/Teal/Emerald/
  Violet/Gold/Ivory filter map in `LOOM_COLOURS`), with woven-row texture,
  gold zari stripes on the border, and a slow moving sheen — like real silk
  moving on the loom. Wooden frame thinned so cloth fills the loom.
- **Opening (like inside the user's GIF):** straight thread replaced with a
  **wavy stitched thread** that draws itself across the screen; logo plaque
  flies up/fades as the silk leaves, smoother exit.

## V9 white-screen fix + real zari border (user preview showed only white)

- Server restarted fresh (new preview process); page verified loads with
  **zero JS errors** in a jsdom run (all sections build: 6 moods, 24 sarees,
  5 reels, 12 rack items, 7 lamps, loom + look pieces).
- **Opening failsafe:** CSS auto-hides the opening overlay after 4.2s even
  if JS were blocked — the page can never trap on a white opening screen.
- **Real gold zari border texture** generated (`assets/silk/zari-border.jpg`)
  now used for the hero bottom border + loom border band instead of CSS stripes.

## V10 soft silk parting (user: tap-open moves "tak tak", wants soft silk + folds)

- **Modal/player cloth open rebuilt:** the 2 rigid photo halves are gone. Each
  side is now **10 fold strips (madippu)** of the real silk photo with soft
  fold shading. A wave ripples across the folds (staggered delays, travelling
  ripple), the cloth gathers, glides sideways bunching at the edges like a
  drawn curtain, swings slightly, settles with a small overshoot, then fades
  away (~2.4s total). A soft sheen sweeps across while it opens.
- **Mood curtains same treatment:** halves are built from 8 fold strips each
  (JS template), parting over 1.5s with an overshoot ease so the silk settles
  softly both ways, and the fold wave keeps rippling while a mood is open.
- Frame-by-frame PIL mock of the motion was used to check the bunch/wave
  geometry before shipping; skew was dropped (would open wedge gaps between
  strips) in favour of rotate+translate+brightness ripple.
- jsdom re-test: zero JS errors, all sections build.

## Testing panna (naane check pannen)

- `node --check app.js` ✔ syntax ok
- Local server-la ellam images/reels 200 ok, page 200 ok
- Browser preview-la: opening → hero swatches → moods → look → filters →
  rack modal → reel player → lamps → loom → bag, ellam click panni paakalam

## Run / deploy

```bash
# local
python3 -m http.server 8000
# -> http://localhost:8000

# Vercel (connected app irukku): repo-va import panna podhum,
# static site — build command thevai illa, output = repo root.
```

Stack: plain HTML/CSS/JS — build step illa, dependency illa. Adhanala
Vercel/any static host-la direct deploy aagum.
