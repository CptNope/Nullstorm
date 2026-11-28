# Nullstorm press kit

Everything here is free to use when writing about Nullstorm. The game and these assets are MIT-licensed; the two fonts in [`fonts/`](fonts/) are under the SIL Open Font License (see the OFL files).

| Asset | Size | What it is |
|---|---|---|
| [`screenshots/`](screenshots/) | 1100×780 | Full page: playfield and build panel. Title, two waves, the Seraph's second form, The Maw, a draft, the Hangar and the Codex |
| [`screenshots/playfield/`](screenshots/playfield/) | 516×764 | The same eight shots, playfield only |
| [`nullstorm-gameplay.gif`](nullstorm-gameplay.gif) | 300×444 | 9 seconds: a busy wave, the Lattice, and a boss second form |
| [`itch/cover.png`](itch/cover.png) | 630×500 (and `@2x`) | Store cover |
| [`itch/banner.png`](itch/banner.png) | 960×230 | Wordmark on transparent |
| [`itch/site-hero.png`](itch/site-hero.png) | 1200×450 | Wide header for web pages |
| [`itch/devlog-launch.png`](itch/devlog-launch.png) | 960×400 | Launch devlog header |
| [`itch/background.png`](itch/background.png), [`itch/embed-bg.png`](itch/embed-bg.png) | 1920×1080, 960×720 | itch.io page and player backgrounds |

`python3 tools/build-itch-art.py` redraws everything in `itch/` from the screenshots. `sh tools/build-itch.sh` builds the zip for the itch.io upload.

**Links:** play on itch.io at https://cptnope.itch.io/nullstorm (donations: https://cptnope.itch.io/nullstorm/donate) or GitHub Pages at https://cptnope.github.io/Nullstorm/; project page at https://jeremyanderson.tech/project/nullstorm-browser-bullet-hell/; source at https://github.com/CptNope/Nullstorm.

**itch.io upload settings:** HTML, *This file will be played in the browser*, viewport 960 × 720, *Mobile friendly* (any orientation), *Fullscreen button* on.
