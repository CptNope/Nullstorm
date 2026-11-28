# Changelog

All notable changes to Nullstorm are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/) (pre-1.0, so minor versions can rebalance freely).

```mermaid
timeline
    title Nullstorm build history (2026-11-28)
    0.1.0 : Core shmup : 5 weapons : 30 upgrades : Hexarch
    0.2.0 : 5 ships : 9 evolutions : Lattice and The Maw : Rerolls and sectors
    0.3.0 : Hangar and shards : Heat : Boss Rush : Hive and Revenant
    0.4.0 : Adaptive soundtrack : Gamepad : Elites : Anomalies
    0.5.0 : Modular codebase : Glaive, Flak, Arc : Records
    0.6.0 : Ultimates : Sector hazards : Boss second forms
    0.7.0 : Daily challenge : Seraph : Minibosses : Codex
    0.7.1 : itch.io release : Press kit and store art : Phone landscape layout
    0.8.0 : Installable PWA and offline play : Ascension 1–10 : Null Tiers and corruptions
    0.8.1 : 0.7.1 merged in : Offline cache refreshed
    0.8.2 : Donate links : Sponsor button
    0.8.3 : SEO and Open Graph : Site links
    0.9.0 : Ship mastery : Trials : Assist and accessibility : Lifetime stats
    0.10.0 : The Orrery : The Oracle and Rewind : Refractor : Blinker and Reflector
```

### Content by version

| Version | Ships | Weapons | Upgrades | Evolutions | Enemy types | Bosses | Modes | Meta systems |
|---|---|---|---|---|---|---|---|---|
| 0.1.0 | 1 | 5 | 30 | 0 | 6 | 1 | 1 | High score |
| 0.2.0 | 5 | 5 | 30 | 9 | 10 | 3 | 1 | Best wave per ship |
| 0.3.0 | 7 | 6 | 37 | 12 | 10 | 3 | 2 | Shards, perks, licences, heat, achievements |
| 0.4.0 | 7 | 6 | 37 | 12 | 10 (+4 elite affixes) | 3 | 2 | + Anomalies, settings |
| 0.5.0 | 7 | 9 | 37 | 12 | 10 | 3 | 2 | + Records |
| 0.6.0 | 7 | 9 | 37 | 12 | 11 (+ debris) | 3 (two forms each) | 2 | + Ultimates |
| 0.7.0 | 7 | 9 | 37 | 12 | 13 (+2 minibosses) | 4 | 3 | + Daily, codex |
| 0.7.1 | 7 | 9 | 37 | 12 | 13 | 4 | 3 | + itch.io build, press kit |
| 0.8.0 | 7 | 9 | 37 | 12 | 13 | 4 | 3 + endless Null Tiers | + Ascension, PWA |
| 0.9.0 | 7 | 9 | 37 | 12 | 13 | 4 | 3 + Trials | + Mastery, Trials, stats |
| **0.10.0** | **8** | **10** | **37** | **12** | **15** | **5** | **3 + Trials** | **+ Orrery unlock** |

```mermaid
gitGraph
    commit id: "0.1.0 core"
    commit id: "0.2.0 ships+evolutions"
    commit id: "0.3.0 hangar+heat"
    commit id: "0.4.0 music+gamepad"
    commit id: "0.5.0 modular split"
    commit id: "0.6.0 ultimates+hazards"
    commit id: "0.7.0 daily+seraph" tag: "v0.7.0"
    commit id: "license + pages"
    branch itch-release
    commit id: "0.7.1 itch+press kit" tag: "v0.7.1"
    checkout main
    commit id: "0.8.0 pwa+ascension+null" tag: "v0.8.0"
    merge itch-release id: "merge 0.7.1 into 0.8.0" tag: "v0.8.1"
    commit id: "0.8.2 donate links" tag: "v0.8.2"
    commit id: "0.8.3 seo" tag: "v0.8.3"
    branch mastery-trials
    commit id: "0.9.0 mastery+trials+assist"
    checkout main
    merge mastery-trials tag: "v0.9.0"
    branch oracle-orrery
    commit id: "0.10.0 orrery+oracle+refractor"
    checkout main
    merge oracle-orrery tag: "v0.10.0"
```

---

## [0.10.0] - 2026-11-28

### Added
- **The Orrery**, the fifth boss:
  - A core shielded by 4 orbiting moons. The core takes 25% damage until every moon falls, then a "Core exposed" banner appears.
  - New `moonfire` pattern: each moon fires an outward fan, and the exposed core adds rings.
  - Its second form brings 4 new moons on a wider, faster orbit.
  - Bosses now rotate through 5.
- **The Oracle**, an 8th ship, unlocked by the new Clockwork Broken achievement (defeat the Orrery):
  - Starts with the Refractor and Chrono Field.
  - Ultimate **Rewind** jumps back 3 seconds: position, hull, shield and bombs return, and every bullet fired in that window vanishes. When the ultimate is ready, a dotted trail shows where Rewind will take you.
  - Mastery paint and signature upgrade (Graze Reactor).
- **Refractor**, a 10th weapon (epic): crystals shatter into rays that hit the nearest enemies and clear small bullets around the burst. Also added to the Daily weapon pool.
- **New enemies:**
  - **Blinker** (from wave 6): flashes a warning ring, then teleports beside you and bursts.
  - **Reflector** (from wave 9): a mirror plate that bounces shots fired from below back at you. Rails, glaives, flak, crystals, beams and explosions get through.
- Codex entries for the new enemies and the Orrery.
- New module `js/17-content.js`.

### Changed
- The offline cache version is now `0.10.0` and includes `js/17-content.js`.
- Enemy bullets now record when they were fired, which Rewind uses.

## [0.9.0] - 2026-11-28

### Added
- **Ship mastery:** each ship earns XP every run (`10·wave + 40·bosses + kills/10`, +10% per Ascension level) and gains 5 levels:
  1. Mastery paint (an alternate colour, switched on the title screen)
  2. +1 starting reroll
  3. +1 starting weapon power
  4. Ultimate starts half charged and charges 15% faster
  5. A signature starting upgrade for each ship
  
  Perks are off in the Daily and in Trials. Ship cards show the mastery level, and the game-over screen shows XP gained and level-ups.
- **Trials:** 7 hand-made challenge runs in a new `js/16-trials.js`:
  - Glass Act
  - Hands Off
  - Gauntlet
  - Bullet Ballet
  - One Shot
  - Null Dive
  - No Choices
  
  Each fixes the ship, mode, weapon, heat and rules, and pays a one-time reward of 150–250 shards. Locked ships can be flown in their Trial.
- **Assist and accessibility settings:**
  - Game speed: 100%, 85% or 70%, with reduced shards and an "Assist" tag in Records.
  - High-contrast bullets.
  - Always-visible hitbox.
- **Lifetime stats** on the Records screen: runs, kills, grazes, bosses, waves, best wave, shards earned, time played and Trials cleared.
- **Achievements:**
  - Trialmaster: clear every Trial (+400 shards).
  - Signature Move: reach Mastery 5 (+300 shards).

### Changed
- The game-over screen says "Trial failed" or "Trial complete" for Trials.
- The records board marks Trial and Assist runs.
- Reset all progress also clears mastery, paints, Trials and lifetime stats.
- The offline cache version is now `0.9.0` and includes `js/16-trials.js`.

## [0.8.3] - 2026-11-28

### Added
- Search and sharing metadata: the title now reads "Nullstorm: Free Bullet-Hell Roguelite in Your Browser | Jeremy Anderson Tech", with a fuller meta description, Open Graph and Twitter card tags (title, description and the 1200×450 hero image), an author link and `VideoGame` structured data (JSON-LD). The structured data lists the itch.io page, the project page on jeremyanderson.tech and this repository as the same game, and Jeremy Anderson Tech as author and publisher.
- The title screen and side panel link to jeremyanderson.tech, the project page and the itch.io page, as well as the donate page. On GitHub Pages these are ordinary links, unlike itch.io and GitHub, which mark outbound links nofollow.

### Changed
- The offline cache version is now `0.8.3`.

## [0.8.2] - 2026-11-28

### Added
- Donate links to https://cptnope.itch.io/nullstorm/donate on the title screen and in the side panel. Both open in a new tab.
- `.github/FUNDING.yml`, so the repository shows a **Sponsor** button that links to the same page.
- A **Support** section in the README, and the donate link in the Play line and the press kit.

### Changed
- The offline cache version is now `0.8.2`.

## [0.8.1] - 2026-11-28

### Changed
- Merges the 0.7.1 itch.io work (press kit, store art, itch packaging, phone-landscape touch layout) with 0.8.0.
- The offline cache version is now `0.8.1`, so installed copies pick up the new landscape layout.

## [0.8.0] - 2026-11-28

### Added
- **Installable app with offline play:**
  - `manifest.webmanifest`, app icons (192, 512, maskable, Apple touch) and theme colours.
  - A versioned service worker (`sw.js`) that precaches every asset (bypassing the HTTP cache) and serves them cache-first. It keeps a separate cache for Google Fonts.
  - An **Install** button on the title screen when the browser offers installation, and a toast when an update takes over.
  - Registration only runs on HTTPS or localhost, so sandboxed previews skip it.
- **Ascension 1–10:** a cumulative difficulty ladder above Heat. Each level adds one modifier:
  - Hardened
  - Scarcity
  - Early Elites
  - Fury
  - Thin Margins
  - Hunted
  - Fragile
  - Velocity
  - Attrition
  - Null Heart (bosses arrive in their second form)
  
  Reaching wave 15 at your highest level unlocks the next. Each level adds +15% score and shards. The title screen has a − / + stepper, and the records board shows each run's level.
- **Null Tiers:** endless escalation from wave 21, one tier every 5 waves. Each tier adds a random corruption, without repeats, and +25% score and shards. The 7 corruptions:
  - Swarm Surge
  - Rebound
  - Death Throes
  - Plating
  - Overclocked Foes
  - Elite Tide
  - Entropy
  
  Each new tier shows a banner, the HUD shows the tier, and the build list shows active corruptions.
- **Achievements:**
  - Null Walker: reach Null Tier 3 (+300 shards).
  - Ascendant: unlock Ascension 5 (+250 shards).
- README sections for installing, Ascension and Null Tiers, including a service-worker lifecycle diagram and an Ascension unlock flow.

### Changed
- The shard and score formulas now include Ascension and Null Tier multipliers.
- Reset all progress also clears Ascension.
- The itch.io zip (`tools/build-itch.sh`) now includes `icons/` and `manifest.webmanifest`. It still leaves out `sw.js`, because itch.io doesn't need the offline cache.
- This release includes the 0.7.1 itch.io work, which was built in parallel and merged in.

## [0.7.1] - 2026-11-28

### Added
- Press kit in `docs/press/`: eight screenshots (full page and playfield only), a 10-second gameplay GIF, store and website art, and the two fonts with their licences.
- `tools/build-itch.sh` zips the game for an itch.io HTML upload, and `tools/build-itch-art.py` redraws the cover, banner, backgrounds and headers from the screenshots.

### Fixed
- On a phone held sideways, the playfield overlapped the touch buttons. The playfield now gets the full height, with FOCUS and DASH on the left and BOMB and ULT on the right.


## [0.7.0] - 2026-11-28

### Added
- **Daily challenge mode.** The date seeds that day's ship, weapon, 2 starting upgrades and 2 heat modifiers. Separate seeded random-number streams drive draft offers, anomaly deals and wave composition, so every attempt on the same day plays out the same. Daily runs pay 1.5× shards and track the day's best score and number of tries.
- **Seraph**, the fourth boss, with a winged design and a halo. Patterns: `wings`, `rain`, `lances` and `halo`, plus `seekers` and `gapring`. Its second form turns gold.
- **Minibosses** partway through waves 7, 9, 12, 14…:
  - **Warlord** alternates aimed fans with heavy rings.
  - **Reaver** locks on, then dashes at you, dropping mines that burst into rings.
  
  Both get a health bar and a warning banner, and drop a power-up, a timed pickup and +20 ultimate charge.
- **Codex** with Enemies, Bosses and Upgrades tabs. Entries are revealed when an enemy spawns, a boss appears or an upgrade is offered in a draft. Undiscovered entries show as `???`. Icons are inline SVG built from the game's own shapes.
- **Daily Grind** achievement: reach wave 10 in a Daily run (+120 shards).
- `mulberry32` and `withRng()` helpers in core, so specific systems can be seeded without touching combat randomness.
- MIT license.
- GitHub Pages deployment from `main`, with `.nojekyll` so the files are served as-is.

### Changed
- The boss rotation now covers 4 bosses: Hexarch → Lattice → The Maw → Seraph.
- The records board and side panel show the Daily mode.
- Reset all progress also clears codex discoveries and Daily history.

## [0.6.0] - 2026-11-28

### Added
- **Ship ultimates**, one per ship, charged by kills, grazes and bosses and fired with V, gamepad Y or the touch ULT button:
  - Striker: Overload
  - Lancer: Giga Lance
  - Warden: Bastion
  - Phantom: Phase Storm
  - Wrecker: Shockwave
  - Hive: Swarm
  - Revenant: Reap
- **Sector hazards:**
  - Debris Field: destructible asteroids that don't hold up wave clears.
  - Ion Storm: telegraphed lightning columns that also hurt enemies.
  - Gravity Rift: a drifting vortex that pulls you and bends bullets.
  
  From sector 5, hazards combine. The sector banner names the active hazards.
- **Boss second forms** at 50% HP: 1.6s of invulnerability while transforming, all bullets wiped, a new colour, a larger hitbox, wider movement, a harsher pattern set, 5.5s pattern cycles and 20% faster fire.
- New modules: `13-hazards.js` and `14-ultimates.js`. The main loop moved to `15-main.js`.

### Fixed
- A fire-rate multiplier precedence bug introduced while adding Overload. It would have cancelled every fire-rate upgrade outside the ultimate, and was caught before release.

## [0.5.0] - 2026-11-28

### Added
- **New weapons:**
  - **Glaive:** returning blades that cut through enemies and small bullets both ways.
  - **Flak Cannon:** shells burst into shrapnel and a small explosion.
  - **Arc Caster** (epic): automatic chain lightning that ignores Bulwark shields.
- **Records board:** the top 10 runs on the device, with score, wave, ship, mode, heat and date. The game-over screen shows the run's rank.
- README with a module map.

### Changed
- **Split the single 800-line HTML file** into `index.html`, `css/style.css` and 14 ordered classic scripts sharing one global scope. Behaviour is unchanged.
- The artifact is now served as multiple files.

### Balance
- Glaive reach increased about 50% (launch speed 900 → 1100, drag 0.93 → 0.945, return delay 0.36s → 0.46s).

## [0.4.0] - 2026-11-28

### Added
- **Procedural adaptive synthwave soundtrack:** a 124 BPM 16th-note scheduler with pad, arpeggio, bass, kick, snare and hats. Intensity changes between title, run and boss. The key shifts each sector, and the music sounds muffled in menus.
- **Settings:** music and sound volume, screen shake, particle level, and a two-click reset of all progress.
- **Gamepad support**, covering both menus and gameplay.
- **Elite enemies** from wave 6: Armored, Hasty, Vengeful and Regen. Elites give 4× score and a guaranteed drop.
- **Anomalies:** 9 risk/reward deals after waves 3, 8, 13…, including Coin Flip, Cursed Core, Prism Shard and Arms Dealer.
- Separate sound-effect and music volume buses.

### Changed
- Shard payouts raised: `10 + score/2000 + 5·wave + 25·bosses` (previously `score/2500 + 3·wave + 20·bosses`).

### Fixed
- The 4 key now picks the fourth draft card when you own the Fourth Option perk.

## [0.3.0] - 2026-11-28

### Added
- **Data Shards and the Hangar**, with 7 permanent perks and 7 upgrade licences:
  - Echo Chamber
  - Proximity Mines
  - Prospector
  - Phoenix Core
  - Lockdown
  - Sentry Post
  - Spite Field
- 3 evolutions built from licensed upgrades: Minefield, Riposte and Fortress.
- **Achievements**, 7 at launch. Two of them unlock new ships:
  - **Hive:** no main gun; drones and missiles do the work.
  - **Revenant:** Phoenix Core and Leech Protocol from the start, and 25% more damage.
- **Heat modifiers:** 6 opt-in difficulty modifiers that multiply score and shards.
- **Boss Rush** mode.
- **Banish** in drafts.

### Fixed
- The Hangar overlay wasn't registered with the overlay switcher, so it never opened.

## [0.2.0] - 2026-11-28

### Added
- **5 ships** with different hull, bombs, speed and starting kits.
- **9 evolutions**, guaranteed an offer after a boss.
- **Enemies:** Mine Layer, Bulwark, Splitter and Shard.
- **Bosses:** Lattice and The Maw. Bosses now rotate.
- **Draft reroll** (2 at the start of a run, +1 per boss) and **skip** (repair, bomb or score instead).
- **Sectors** with a palette change after each boss.

### Changed
- Tighter wave pacing.

### Fixed
- Bosses weren't flagged as bosses, so the "Core broken" bonus draft never triggered and Singularity bombs could pull bosses around.

## [0.1.0] - 2026-11-28

### Added
- The first playable version: a vector bullet-hell shmup in one HTML file.
  - Focus mode with a visible hitbox, bombs and grazing.
  - Score multiplier and gems.
  - High score saved on the device.
- **5 weapon modes:** Pulse, Lance Beam, Scattergun, Railgun and Wave Motion.
- **30 stackable upgrades** across 3 rarities, drafted after every wave.
- **Enemies:** Drone, Weaver, Spinner, Tank, Sniper and Carrier.
- **Hexarch**, the first boss, every 5 waves.
- **8 pickups:** P, H, B, OD, TS, PR, PG and SH.
- **Touch controls.**
- **Synthesized sound effects.**
