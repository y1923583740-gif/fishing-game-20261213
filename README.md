[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) [![rank](https://make.fun/badge/best-fishing-game-20261213-1200/y1923583740-gif/fishing-game-20261213/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) [![reward](https://make.fun/badge/best-fishing-game-20261213-1200/y1923583740-gif/fishing-game-20261213/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

# Last Light Angler

A complete, original fishing game for make.fun's **"Make the best fishing
game"** bounty ($100, closes 2026-12-14 20:00 CST). Static files only, plays
offline in a desktop browser: open `game/index.html`.

**One line:** ninety seconds of dusk on a lantern-lit pier — charge and angle
your cast into the shallows, midwater or the deep, strike the instant the
bobber plunges, then ride the line tension home before it snaps, filling an
eight-species fish log as the light fails and the bites get faster.

## How to play

- **Cast:** hold **Space** or the mouse to charge power (it ping-pongs, so
  timing matters), release to throw. **↑/↓** or mouse height sets the angle;
  a dotted arc previews the landing spot. Farther casts reach the deep, where
  rare fish live — and fight harder.
- **Strike:** fish shadows circle the bobber and nibble (fake dips — striking
  early scares the fish). When the bobber plunges with a **!**, hit Space or
  click inside the window; a sub-0.26s strike is a *perfect hook* and starts
  the fish closer.
- **Reel:** hold to reel in, release to cool the line. Tension climbs while
  you hold and spikes during telegraphed surges; keep it in the green zone to
  reel fastest, and never let it hit 100 or the line snaps. Let it run too
  far and it spools you.
- **Score:** eight species from Bluegill to the Legendary Moonfish, each with
  rarity, random weight and fight strength. Consecutive catches build a
  combo multiplier (up to ×3); misses and snaps reset it. Every three catches
  the dusk deepens a level — the sky darkens, bite windows shrink, surges
  strengthen, and rare fish grow bolder.
- **Kept between visits:** best score and the fish log (species discovered,
  counts, best weights) in localStorage.
- **Sound:** synthesised WebAudio, no audio files — cast whoosh, splashes,
  nibble blips, bite chime, reel clicks, surge growl and a rarity-pitched
  catch arpeggio. **M** mutes, **R** restarts, **P** pauses.

## Run / hand in

- Play: open `game/index.html`, or serve the folder with any static server.
- Hand-in program (Node 22): `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
  copies `game/` and `screenshots/` out and writes `dossier.json` with the
  vendored make.fun library (`vendor/makefun-game.ts`, copied unchanged).

MIT licensed. Original idea, art, sounds and names; no network requests.
