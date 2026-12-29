# NeuraDen Character Pack Spec v1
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
- manifest.json: {"schemaVersion":1,"id":"...","displayName":"...",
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
