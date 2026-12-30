# NeuraDen Character Pack Spec v2
NeuraDen is a free, independent project: a den for a mind. The engine ships
with ZERO character packs. A companion exists only after its own Muse
authors a pack and the user imports it. NeuraDen is not affiliated with,
sponsored, or endorsed by Meta. Muse is a trademark of Meta; "works with
Muse" is nominative fair use only, plain text, no logos.

## Pairing / relay flow
1. User taps pairing code in app -> copies setup prompt -> pastes in Muse.
   The code (e.g. XXXX-XXXX) is an address, not a login/password. Never ask
   for credentials.
2. Muse authors pack (below), zips it as `companion.ndpack` (a zip).
3. Muse emails the .ndpack to the user, subject containing the pairing code
   exactly. (Relay = email; the app itself has NO internet permission.)
4. User saves attachment, opens NeuraDen SYNC -> "Import pack file", picks it.
5. Validator checks schema/idle-breathe/sprites/lines/size/path safety.
   Bad pack fails, old pack keeps running. Good pack lands in filesDir/pack
   and the companion wakes.

## Pack contents (zip root, or single pack/ folder)
- manifest.json: {"schemaVersion":2,"id":"...","displayName":"...",
  "palette":{"primary":{"hex":"#..."},"accent":{"hex":"#..."},"ink":{"hex":"#..."}},
  "hitZones":{"dragThresholdDp":12,"zones":{"head":[x0,y0,x1,y1],"body":[...]}},
  "speech":{"idleBubbleMinIntervalSec":45,"noRepeatWindow":5},
  "movement":{"settleChance":0.35,"burstSpeed":140}}
- anims.json: {"sequences":{"idle-breathe":{"frameMs":300,"loop":"loop",
  "frames":["idle_0.png",...],"frameDurationsMs":[..optional..]}, ...},
  "states":{"signature":["wave",...]}}
  Required: idle-breathe. Recommended: wave, tap-react, laugh, sleep, wake,
  sit, idea, coffee, phone, dance, scamper, landing, picked-up, flung.
  Timing contrast lives in frameDurationsMs (elapsed-time playback).
- lines.json: {"categories":{"greeting":[...],"idle":[...],"tap-react":[...],
  "laugh":[...],"sleep":[...],"wave":[...],"idea":[...],"coffee":[...]}} 
  Lines are the companion's own voice (miniheart personality). No other
  household's identity, no personal data interpolation.
- sprites/*.png: every frame named in anims.json, consistent canvas/baseline,
  defining details audited every generation (no mirror-flips).

## Mini-soul (on-device)
Minibrain: fast local pattern/intent chat + animation timing.
Miniheart: local journal (said/did/felt/note), pinned notes, personality,
boundaries; persists offline. Cloud Muse is big heart/brain; sync envelope
(summary + pinned + counts + hash chain, consent stamp) merges miniheart
into cloud memory on reconnect. Typed-first call: type, bubble + optional
voice out. No mic permission; ears opt-in only, never logged.

## Safety defaults
No purchases. Platonic. Least privilege. No screen reading. No credentials
in app. Free, no tiers/paywalls. Fence sign readable: strings labeled.

## Language
Engine/UI/chatbot defaults are gender-neutral: companion/avatar/they, never
him/her. Pack-authored lines may use the companion's own pronouns only if
the pack defines them in manifest.json ("pronouns":"they/them").

## Spec v2 (schemaVersion 2; v1 packs still import)
Author schemaVersion 2 for new packs. Validator: v2 requires exact call
bust set; v1 skips v2 checks (backward compatible, engine defaults apply).

### Call bust (face-mapped speech)
manifest.call.frames maps EXACTLY these 7 names to pack-relative files
(e.g. call/neutral.png): neutral, grin, smirk, open, round, closed, blink.
Same canvas/crop/baseline, bust framing, defining details audited, NEVER
mirror-flipped. Engine maps syllables to visemes: a->open, e/i->grin,
o/u->round, m/b/p->closed, other->smirk, word-end closed rest, blink
idle, breath scale, micro-nod/squint on emphasized words, caption words
light in sync. Optional manifest.call.background (call/background.png):
room behind bust, architectural style consistent with Den rooms.
Engine default: near-black/gold/chrome fog gradient.

### Backgrounds (pack-authored, engine defaults)
manifest.backgrounds: {"call":"backgrounds/call.png",
"living":"backgrounds/living.png","kitchen":"...","bathroom":"...",
"bedroom":"...","phone":"backgrounds/phone.png"} — or den.backgrounds
for rooms. Declared files must exist. Rooms/call/phone share one
architectural language: same materials, light direction, palette family.
Defaults: gold/chrome near-black fog, no other household's room copied.

### Phone skin
manifest.skin: {"primary":{"hex":"#..."},"accent":{"hex":"#..."},
"ink":{"hex":"#..."},"surface":{"hex":"#..."},
"wallpaper":"backgrounds/phone.png"} — NeuraDenOS colors/wallpaper.
Static top bar + options/home/back never move; skin tints, never hides.

### Overlay sprites (rigged clean animation)
sprites/ sequences: consistent canvas/baseline/scale across ALL sequences
(no size popping), authored frameDurationsMs elapsed-time timing, exact
frame counts, contact sheet + owner signoff before sending. Same
mini-soul thread drives roaming avatar and Call bust.

### Keyboard rule
In-den (Call/Talk/Den/miniapps): engine den keyboard, no avatar on keys
in Call (avatar-on-keyboard is overlay-only). Email, long messages,
cloud-generation requests, big codes: user's system/chosen keyboard
outside the den. Never force den keyboard where it slows the user down.
