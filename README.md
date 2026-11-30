# Nullstorm

**A vector-graphics bullet-hell shmup for the browser, built around run-changing upgrades.**

Clear a wave, draft an upgrade and rebuild your ship. Upgrades fuse into evolutions, each ship has its own ultimate, and Data Shards earned in every run buy permanent unlocks. Nullstorm is plain HTML, CSS and JavaScript on a single `<canvas>`: no build step, no dependencies and no asset files. Even the soundtrack is generated live in the browser.

> **Play now:** **https://cptnope.itch.io/nullstorm** (itch.io, free with donations welcome: **[donate](https://cptnope.itch.io/nullstorm/donate)**) or **https://cptnope.github.io/Nullstorm/** (GitHub Pages, deployed from `main`). The GitHub Pages version installs as an app and plays offline; see [Install and offline play](#install-and-offline-play). You can also open `index.html` locally; see [Running locally](#running-locally). More about the game: [Nullstorm on jeremyanderson.tech](https://jeremyanderson.tech/project/nullstorm-browser-bullet-hell/).
>
> **Discord:** chat and voice in **#nullstorm** on the [Jeremy Anderson Tech server](https://discord.gg/eXWcYpUf4T), with a voice channel for playing together.

---

## Contents

- [Features at a glance](#features-at-a-glance)
- [Install and offline play](#install-and-offline-play)
- [Running locally](#running-locally)
- [Controls](#controls)
- [How a run works](#how-a-run-works)
- [Game modes](#game-modes)
- [Ships and ultimates](#ships-and-ultimates)
- [Weapons](#weapons)
- [Upgrades](#upgrades)
- [Evolutions](#evolutions)
- [Enemies](#enemies)
- [Bosses](#bosses)
- [Sector hazards](#sector-hazards)
- [Pickups](#pickups)
- [Anomalies](#anomalies)
- [Meta-progression](#meta-progression)
- [Ascension](#ascension)
- [Null Tiers](#null-tiers)
- [Ship mastery](#ship-mastery)
- [Trials](#trials)
- [Assist and accessibility](#assist-and-accessibility)
- [Scoring and shards](#scoring-and-shards)
- [Architecture](#architecture)
- [Saved data](#saved-data)
- [Testing](#testing)
- [Deployment](#deployment)
- [Support](#support)
- [License](#license)
- [Changelog](CHANGELOG.md)

---

## Features at a glance

| Area | What's in the game |
|---|---|
| Ships | 8 ships, each with its own loadout and a charged ultimate. 3 of them are unlocked through achievements. |
| Weapons | 10 weapon modes, including the beam, railgun, glaive, flak, auto-targeting lightning, refracting crystals and a no-gun drone mode |
| Upgrades | 37 stackable upgrades (7 of them licensed through the Hangar), across 3 rarities |
| Evolutions | 12 fusions that unlock when two upgrades reach the right levels |
| Enemies | 12 regular types, 2 minibosses, 4 elite affixes and a hazard enemy |
| Bosses | 5 bosses with 6 patterns each and a second form at half health. The Orrery is shielded by orbiting moons |
| Sectors | 3 environmental hazards that stack together in later sectors |
| Modes | Standard (endless, with Null Tiers past wave 20), Boss Rush and a seeded Daily challenge |
| Meta | Data Shards, Ascension, 7 Hangar perks, 7 upgrade licences, 8 achievements, a codex and a records board |
| Difficulty ladder | 10 Ascension levels on top of Heat, each unlocked by surviving to wave 15 |
| Endless | Null Tiers every 5 waves past 20, each adding one of 7 corruptions |
| App | Installable PWA with offline play and an update notice |
| Mastery | Per-ship XP and 5 levels of perks, ending in a signature starting upgrade and an alternate paint |
| Trials | 7 hand-made challenge runs with fixed setups and one-time shard rewards |
| Accessibility | Game-speed assist, high-contrast bullets, always-visible hitbox and lifetime stats |
| Risk / reward | 6 heat modifiers and 9 anomaly deals |
| Audio | Procedural synthwave that changes with the game state, plus synthesized sound effects |
| Input | Keyboard, touch (drag to move, with on-screen buttons) and gamepad |

```mermaid
pie showData
    title Draft pool by category
    "Common" : 12
    "Rare" : 19
    "Epic" : 6
    "Weapon" : 8
    "Evolution" : 12
```

---

## Install and offline play

Nullstorm is a Progressive Web App. On GitHub Pages:

- **Desktop Chrome or Edge:** use the **Install** button on the title screen, or the install icon in the address bar.
- **Android:** use the **Install** button, or the browser menu → *Install app*.
- **iOS Safari:** Share → *Add to Home Screen*.

After the first visit, a service worker caches every game file, so the game runs with no connection. Fonts are cached the first time they load; until then, the game falls back to system fonts.

```mermaid
sequenceDiagram
    participant Page as index.html
    participant SW as sw.js
    participant Cache as Cache Storage
    participant Net as GitHub Pages
    Page->>SW: register (HTTPS or localhost only)
    SW->>Net: install: fetch every asset (bypassing the HTTP cache)
    SW->>Cache: store as nullstorm-VERSION
    SW->>SW: skipWaiting, activate, delete old caches, claim
    Page->>SW: later requests
    SW->>Cache: cache-first lookup
    alt cached
        Cache-->>Page: response (works offline)
    else not cached
        SW->>Net: fetch, then store a copy
    end
    Note over Page,SW: When a new version takes over, the player sees a toast. The new files load on the next launch.
```

> **Releasing an update:** bump `VERSION` in `sw.js`. Otherwise installed players keep the cached build.

## Running locally

The game uses classic `<script>` tags, so opening `index.html` straight from disk works. To serve it over HTTP instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Service workers need HTTPS or `localhost`, so offline mode works on `localhost` but not on `file://`. Nothing to install. The only external request is for Google Fonts (Orbitron and Chakra Petch), and the game falls back to system fonts without it.

---

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Move | WASD / arrow keys | Left stick / d-pad | Drag anywhere on the playfield |
| Fire | Automatic | Automatic | Automatic |
| Focus (slow, shows hitbox) | Shift | Any bumper or trigger | **FOCUS** (hold) |
| Bomb | X | B or X | **BOMB** |
| Dash (needs Phase Drive) | C | A | **DASH** |
| Ultimate | V | Y | **ULT** |
| Pause | P / Esc | Start | — |
| Mute | M | — | — |
| Draft: pick | 1–4 / Enter | A | Tap a card |
| Draft: reroll / banish / skip | R / B / 0 | Y / Back / — | Buttons |
| Title: change ship | ← → | D-pad left and right | Tap a ship |

---

## How a run works

```mermaid
flowchart TD
    A([Launch]) --> B[Wave n spawns]
    B --> C{n % 5 == 0?}
    C -- yes --> BOSS[Boss fight]
    C -- no --> D[Enemy groups by budget<br/>+ elites from wave 6<br/>+ miniboss on 7, 9, 12, 14…]
    D --> E[Wave clear: gems vacuumed]
    BOSS --> P2{HP < 50%?}
    P2 -- yes --> TF[Transform: bullets wiped,<br/>second form]
    TF --> KO[Core broken]
    KO --> BON[Bonus draft: rarer cards,<br/>evolution guaranteed if eligible]
    BON --> SEC[Sector + 1: new hazard,<br/>new palette, +1 reroll]
    SEC --> B
    E --> DR[Draft: pick 1 of 3 or 4<br/>or reroll / banish / skip]
    DR --> AN{n % 5 == 3?}
    AN -- yes --> EV[Anomaly: risk/reward deal]
    AN -- no --> B
    EV --> B
    B -. "wave 21, 26, 31…" .-> NT[Null Tier + 1:<br/>one random corruption added]
    NT -.-> B
    B -. hull reaches 0 .-> PH{Phoenix Core unused?}
    PH -- yes --> B
    PH -- no --> OV([Game over: shards + records])
```

### Game states

```mermaid
stateDiagram-v2
    [*] --> Title
    Title --> Hangar
    Hangar --> Title
    Title --> Settings
    Settings --> Title
    Title --> Records
    Records --> Title
    Title --> Codex
    Codex --> Title
    Title --> Play: Launch (Standard / Daily)
    Title --> Draft: Launch (Boss Rush outfits first)
    Play --> Pause: P / Esc / window blur
    Pause --> Play
    Pause --> Settings
    Pause --> Title: Quit
    Play --> Draft: wave cleared
    Draft --> Anomaly: wave % 5 == 3 (not Rush)
    Draft --> Play
    Anomaly --> Play
    Play --> Over: hull 0
    Over --> Title
```

---

## Game modes

| Mode | Waves | Bosses | Anomalies | Heat | Shard multiplier |
|---|---|---|---|---|---|
| **Standard** | Endless. Wave composition is built from a budget that grows each wave | Every 5th wave | After waves 3, 8, 13… | Your choice | ×1.0 × heat |
| **Boss Rush** | Every wave is a boss | Every wave, starting with a bonus "outfit" draft | Off | Your choice | ×1.2 × heat |
| **Daily** | Waves are seeded from the date | Every 5th wave | On | Fixed: 2 modifiers per day | ×1.5 × heat |

### How the Daily is seeded

```mermaid
flowchart LR
    DATE["Local date<br/>YYYYMMDD"] --> KEY[key]
    KEY --> M1["mulberry32(key × 2654435761)"]
    M1 --> CFG["Daily config<br/>ship · weapon · 2 starting upgrades · 2 heat modifiers"]
    KEY --> M2["mulberry32(key × 7 + 1)"]
    M2 --> DR[Draft offers and anomaly deals]
    KEY --> M3["mulberry32(key × 13 + 2)"]
    M3 --> WV[Wave composition and timing]
    CFG --> RUN([Same run setup for everyone that day])
    DR --> RUN
    WV --> RUN
```

Combat randomness (particles, spawn jitter inside a group) still uses `Math.random`. Only the parts that decide the run are seeded. Daily scores are stored on each device, and there's no shared leaderboard.

---

## Ships and ultimates

The ultimate meter fills from kills (+1.6, big enemies +6, minibosses +20, bosses +30) and grazes (+0.5). When it's full, press **V**.

| Ship | Hull | Bombs | Speed | Weapon | Starting kit | Passive | Ultimate | Unlock |
|---|---|---|---|---|---|---|---|---|
| **Striker** | 3 | 3 | 330 | Pulse | — | — | **Overload**: 6 seconds of triple fire rate with piercing shots | Available |
| **Lancer** | 2 | 3 | 330 | Lance Beam | — | Focus mode moves at 205 instead of 150 | **Giga Lance**: a screen-splitting beam that erases everything in its path | Available |
| **Warden** | 4 | 2 | 285 | Pulse | Satellite, Aegis Shell | Deals 15% less damage | **Bastion**: a dome that erases every bullet that touches it for 6 seconds | Available |
| **Phantom** | 2 | 2 | 385 | Pulse | Phase Drive | Every graze cuts 0.12s off the dash cooldown | **Phase Storm**: 5 untouchable seconds with three shadow ships firing alongside you | Available |
| **Wrecker** | 3 | 2 | 320 | Scattergun | Volatile Cores | — | **Shockwave**: three expanding blast rings that wipe bullets and crush enemies | Available |
| **Hive** | 3 | 3 | 320 | Drone link | Satellite 3, Swarm Pods 2 | No main gun until you draft a weapon | **Swarm**: 30 seeker missiles at once | Reach wave 10 |
| **Revenant** | 2 | 2 | 340 | Pulse | Phoenix Core, Leech Protocol | Deals 25% more damage | **Reap**: every enemy loses a third of its health and you repair 1 hull | Beat a boss without being hit |
| **Oracle** | 3 | 2 | 335 | Refractor | Chrono Field | Records 3 seconds of history | **Rewind**: jump back 3 seconds. Your position, hull, shield and bombs return, and every bullet fired since then vanishes | Defeat the Orrery |

---

## Weapons

You start with your ship's weapon. Drafts offer weapon swaps; taking one replaces the current weapon, and every weapon mode is unique.

| Weapon | Rarity | Behaviour |
|---|---|---|
| **Lance Beam** | Epic | continuous beam that burns away small bullets. Ignores shot mods |
| **Scattergun** | Rare | short-range shotgun blasts. Brutal up close |
| **Railgun** | Epic | slow, heavy shots that pierce everything |
| **Wave Motion** | Rare | weaving twin streams that sweep the screen |
| **Pulse Cannon** | Common | return to the classic parallel stream |
| **Glaive** | Rare | spinning blades fly out and return, cutting enemies and small bullets both ways |
| **Flak Cannon** | Rare | shells burst into shrapnel clouds mid-air |
| **Arc Caster** | Epic | auto-targeting lightning that chains between enemies. No aiming required |
| **Refractor** | Epic | crystals shatter into rays aimed at the nearest enemies, and clear small bullets around them |
| **Drone link** | Hive only | No main gun; your drones and missiles do the work until you draft a weapon |

How the stat upgrades apply to each weapon:

| Upgrade | Pulse | Lance | Scatter | Rail | Wave | Glaive | Flak | Arc | Refractor |
|---|---|---|---|---|---|---|---|---|---|
| Fan Array (spread) | +2 angled streams | +2 side beams | wider cone, +3 pellets | +2 side rails | +2 angled pairs | +2 blades | +1 shell | +1 chain jump | +1 crystal, +2 rays |
| Weapon power (P) | +1 parallel stream | wider beam | +1 pellet | damage | damage | longer reach | +2 shrapnel | +1 chain jump | +1 ray |
| Pierce / Ricochet / Homing / Split | yes | no (the beam already pierces) | yes | pierce built in | yes | own behaviour | on the shrapnel | no | no (rays always hit) |

---

## Upgrades

Draft weights by rarity: Common 10, Rare 4.5, Epic 1.6, Evolution 6. Bonus drafts after a boss multiply the rare and epic weights.

| Upgrade | Rarity | Max | Effect (→ higher levels) | Notes |
|---|---|---|---|---|
| **Fan Array** | Common | 3 | +2 angled streams on your main gun | — |
| **Overclock** | Common | 5 | +25% fire rate | Evolves: Meltdown |
| **Hot Rounds** | Common | 5 | +25% damage | — |
| **Needle Tips** | Common | 3 | Shots pierce +1 enemy | Evolves: Pinball Wizard |
| **Ricochet** | Common | 3 | Shots bounce off walls +1 time | Evolves: Pinball Wizard |
| **Seeker Logic** | Rare | 3 | Shots curve toward enemies | Evolves: Hive Mind |
| **Fracture** | Rare | 2 | Shots shatter into shards on impact → Shards split again and hit harder | Evolves: Cluster Storm |
| **Swarm Pods** | Rare | 4 | Auto-launch +1 homing missile volley | Evolves: Hive Mind |
| **Satellite** | Common | 4 | +1 orbiting drone that blocks bullets and fires | Evolves: Tesla Halo, Twin Souls, Fortress |
| **Mirror Plating** | Epic | 1 | Drones reflect bullets back as seekers | Needs Satellite |
| **Tail Gunner** | Common | 2 | Adds rear-facing guns | — |
| **Arc Coil** | Rare | 3 | Kills arc lightning to nearby enemies | Evolves: Tesla Halo |
| **Volatile Cores** | Rare | 3 | Kills explode, hurting enemies and erasing bullets. Chain reactions! | Evolves: Cluster Storm, Minefield |
| **Graze Reactor** | Rare | 3 | Grazing bullets fills Overdrive: 2× fire, 1.5× damage | Evolves: Meltdown, Riposte |
| **Event Horizon** | Epic | 3 | While focused you eat nearby bullets (guns at half rate). 60 eaten = +1 bomb | Evolves: Dark Matter |
| **Capacitor** | Rare | 2 | Hold focus to charge; release for a piercing nova | — |
| **Phase Drive** | Rare | 3 | Unlock dash (C): a blink with invulnerability → Dash leaves a burning wake → Faster dash recharge; dash erases bullets on its path | Evolves: Time Lord |
| **Chrono Field** | Rare | 3 | Enemy bullets near you slow down | Evolves: Time Lord |
| **Mirror Ghost** | Epic | 1 | A mirrored phantom ship copies your main gun | Evolves: Twin Souls |
| **Glass Cannon** | Epic | 1 | 2.2× damage. Max hull becomes 1. No going back | Excludes Hull Plating |
| **Hull Plating** | Common | 4 | +1 max hull and full repair | Excludes Glass Cannon |
| **Aegis Shell** | Rare | 3 | Regenerating shield blocks one hit → Shield recharges faster | — |
| **Tractor Beam** | Common | 3 | Bigger pickup radius | — |
| **Shrapnel Bombs** | Rare | 2 | +1 bomb. Bombs turn erased bullets into seeker shards | Evolves: Dark Matter |
| **Singularity** | Epic | 1 | Bombs become a black hole that swallows bullets, then detonates | — |
| **Leech Protocol** | Rare | 2 | Repair 1 hull every few dozen kills | Evolves: Red Mist |
| **Weak Point** | Common | 3 | +12% chance to crit for 3× | — |
| **Retaliation** | Rare | 1 | Getting hit wipes the screen and fires a bullet ring | — |
| **Greed Engine** | Rare | 2 | +50% score, more drops — but enemy bullets are faster | — |
| **Bloodrush** | Rare | 2 | Kill streaks ramp up your fire rate | Evolves: Red Mist |

### Licensed upgrades (buy in the Hangar)

| Upgrade | Rarity | Max | Effect | Licence | Notes |
|---|---|---|---|---|---|
| **Echo Chamber** | Rare | 2 | Every 3rd volley repeats itself a beat later → Echo every 2nd volley | 60 shards | — |
| **Proximity Mines** | Common | 3 | Drop mines in your wake that detonate on contact | 50 shards | Evolves: Minefield |
| **Prospector** | Common | 2 | Every gem collected adds damage for the rest of the wave | 40 shards | — |
| **Phoenix Core** | Epic | 1 | Once per run, cheat death: full repair and a screen wipe | 150 shards | — |
| **Lockdown** | Rare | 1 | Bombs freeze every enemy for 3 seconds | 70 shards | — |
| **Sentry Post** | Rare | 3 | +1 auto-aiming turret deployed at the start of each wave | 90 shards | Evolves: Fortress |
| **Spite Field** | Rare | 2 | Half your grazes launch a seeker shard from the bullet → Every graze launches a seeker | 80 shards | Evolves: Riposte |

---

## Evolutions

When both ingredients reach the listed levels, the evolution can show up in drafts. After a boss, it's guaranteed a slot. Evolutions are unique and take a draft pick like any other card.

| Evolution | Recipe | Effect |
|---|---|---|
| **Cluster Storm** | Fracture 2 + Volatile Cores 2 | Every shard detonates on impact |
| **Tesla Halo** | Satellite 3 + Arc Coil 2 | Drones lash nearby enemies with lightning |
| **Hive Mind** | Swarm Pods 3 + Seeker Logic 2 | Missiles launch twice as often and burst into micro-missiles |
| **Dark Matter** | Event Horizon 2 + Shrapnel Bombs 1 | Every bullet you eat is fired back as a seeker |
| **Time Lord** | Chrono Field 3 + Phase Drive 2 | Dashing freezes every bullet on screen for 1.5s |
| **Pinball Wizard** | Needle Tips 3 + Ricochet 3 | +4 bounces, and each bounce makes a shot 30% stronger |
| **Meltdown** | Graze Reactor 3 + Overclock 3 | Overdrive lasts twice as long and sprays bullet rings |
| **Red Mist** | Bloodrush 2 + Leech Protocol 2 | Bloodrush stacks to 40 and also boosts damage |
| **Twin Souls** | Mirror Ghost 1 + Satellite 2 | Your Mirror Ghost gets its own drones and blocks bullets |
| **Minefield** | Proximity Mines 3 + Volatile Cores 1 | Mines drop twice as often with a huge blast radius |
| **Riposte** | Spite Field 2 + Graze Reactor 2 | Spite fires piercing triple bursts |
| **Fortress** | Sentry Post 3 + Satellite 2 | Turrets fire twice as fast and shield the area around them |

```mermaid
flowchart LR
    classDef evo fill:#2c1446,stroke:#ffe14a,color:#ffe14a
    split["Fracture"] --> e_cluster{{"Cluster Storm"}}
    volatile["Volatile Cores"] --> e_cluster{{"Cluster Storm"}}
    orbit["Satellite"] --> e_tesla{{"Tesla Halo"}}
    chain["Arc Coil"] --> e_tesla{{"Tesla Halo"}}
    missile["Swarm Pods"] --> e_swarm{{"Hive Mind"}}
    home["Seeker Logic"] --> e_swarm{{"Hive Mind"}}
    absorb["Event Horizon"] --> e_dark{{"Dark Matter"}}
    bombsmith["Shrapnel Bombs"] --> e_dark{{"Dark Matter"}}
    warp["Chrono Field"] --> e_time{{"Time Lord"}}
    dash["Phase Drive"] --> e_time{{"Time Lord"}}
    pierce["Needle Tips"] --> e_pinball{{"Pinball Wizard"}}
    bounce["Ricochet"] --> e_pinball{{"Pinball Wizard"}}
    graze["Graze Reactor"] --> e_reactor{{"Meltdown"}}
    rapid["Overclock"] --> e_reactor{{"Meltdown"}}
    frenzy["Bloodrush"] --> e_blood{{"Red Mist"}}
    vamp["Leech Protocol"] --> e_blood{{"Red Mist"}}
    clone["Mirror Ghost"] --> e_ghost{{"Twin Souls"}}
    orbit["Satellite"] --> e_ghost{{"Twin Souls"}}
    pmine["Proximity Mines"] --> e_minefield{{"Minefield"}}
    volatile["Volatile Cores"] --> e_minefield{{"Minefield"}}
    spite["Spite Field"] --> e_riposte{{"Riposte"}}
    graze["Graze Reactor"] --> e_riposte{{"Riposte"}}
    sentry["Sentry Post"] --> e_fortress{{"Fortress"}}
    orbit["Satellite"] --> e_fortress{{"Fortress"}}
    class e_cluster evo
    class e_tesla evo
    class e_swarm evo
    class e_dark evo
    class e_time evo
    class e_pinball evo
    class e_reactor evo
    class e_blood evo
    class e_ghost evo
    class e_minefield evo
    class e_riposte evo
    class e_fortress evo
```

---

## Enemies

HP is multiplied by the wave scaler `hpMul = (1 + 0.14·(wave−1) + 0.1·max(0, wave−10))`, then by heat and anomalies.

| Enemy | Base HP | Radius | Score | First wave | Behaviour |
|---|---|---|---|---|---|
| **Drone** | 3 | 13 | 100 | 1 | Dives in formation and fires aimed shots. Fragile. |
| **Weaver** | 5 | 14 | 150 | 2 | Snakes down the screen spraying fans of bullets. |
| **Spinner** | 16 | 18 | 300 | 3 | Parks and spins out a bullet spiral, then retreats. |
| **Layer** | 10 | 16 | 350 | 3 | Crosses the screen dropping mines that burst into rings. |
| **Sniper** | 8 | 14 | 250 | 4 | Locks on with a laser sight, then fires a fast stream at that spot. |
| **Splitter** | 12 | 20 | 400 | 5 | Breaks into three ramming shards when destroyed. |
| **Shard** | 2 | 9 | 60 | 5 (from Splitters) | Scatters, then rams straight at you. |
| **Tank** | 42 | 26 | 700 | 6 | Slow and heavy. Fires dense bullet rings. |
| **Bulwark** | 32 | 22 | 650 | 7 | Shielded until it opens up to fire. Railgun shots and lightning ignore the shield. |
| **Carrier** | 95 | 36 | 1500 | 8 | Launches drones and alternates bullet flowers. |
| **Rock** | 12 | 20 | 50 | Debris Field sectors | Debris Field hazard. Soaks up shots and hurts on contact. |
| **Warlord** (miniboss) | 170 | 32 | 5000 | 7, 9, 12, 14… | Miniboss. Alternates wide aimed fans with heavy rings. |
| **Blinker** | 8 | 12 | 350 | 6 | Flashes a warning ring, teleports to that spot near you, then bursts. |
| **Reflector** | 14 | 17 | 450 | 9 | A mirror plate: shots that hit it from below bounce back at you. Hit it from the side, or use beams, rails, blades, crystals or explosions. |
| **Reaver** (miniboss) | 130 | 22 | 5000 | 7, 9, 12, 14… | Miniboss. Locks on, then dashes at you leaving a trail of mines. |

### Elites (from wave 6)

Each spawn has a `min(25%, 6% + 1.2%·(wave−6))` chance to become an elite: gold outline, label, 4× score and a guaranteed drop. Elites are off in Boss Rush.

| Affix | Effect |
|---|---|
| **Armored** | Triple HP |
| **Hasty** | Moves and fires 50% faster |
| **Vengeful** | Releases a ring of 18 bullets when it dies |
| **Regen** | Heals 6% of max HP per second |

---

## Bosses

Bosses rotate in order: HEXARCH → LATTICE → THE MAW → SERAPH → ORRERY. Base HP is `520 × (1 + 0.9k) × (1 + 0.35(k−1))` for the k-th boss. Each pattern runs for 7s, and a boss unlocks `3 + k` of its first-form patterns. Below 35% HP, every boss adds an aimed white burst on top of its pattern.

| Boss | Colour (form 1 → form 2) | First form patterns | Second form patterns |
|---|---|---|---|
| **HEXARCH** | `#ff3fa4` → `#c56bff` | spiral, fan, flower, curtain, orbs, sweep | spiral, flower, orbs, sweep, fan |
| **LATTICE** | `#5fffb0` → `#7ab8ff` | walls, crossfire, seekers, mines, stream, gapring | walls, mines, crossfire, gapring, seekers |
| **THE MAW** | `#ffb04a` → `#ff3b3b` | petal, gapring, summon, stream, spiral, orbs | petal, summon, spiral, gapring, stream |
| **SERAPH** | `#7ad7ff` → `#ffe14a` | wings, rain, lances, halo, seekers, gapring | wings, halo, lances, rain, spiral |
| **ORRERY** | `#9dff7a` → `#ffd84a` | moonfire, gapring, seekers, rain, petal, spiral | moonfire, halo, gapring, stream, spiral |

```mermaid
stateDiagram-v2
    [*] --> Entering
    Entering --> FirstForm: reaches y = 170
    FirstForm --> FirstForm: pattern swap every 7s
    FirstForm --> Transform: HP < 50%
    Transform --> SecondForm: after 1.6s (invulnerable, all bullets wiped)
    SecondForm --> SecondForm: pattern swap every 5.5s, fires 20% faster
    SecondForm --> Enraged: HP < 35%
    Enraged --> Destroyed: HP 0
    Destroyed --> [*]: Core broken, bonus draft, sector + 1
```

### The Orrery's moons

The Orrery spawns 4 moons, each with 12% of its HP, orbiting in an ellipse and firing aimed shots. While any moon is alive, the core takes only **25% damage**. When the last moon falls, a "Core exposed" banner appears and the core takes full damage. The second form brings 4 new moons (8% HP each) on a wider, faster orbit. Defeating the Orrery unlocks the **Oracle**.

```mermaid
stateDiagram-v2
    [*] --> Shielded: 4 moons (12% HP each)
    Shielded --> Exposed: last moon destroyed
    Exposed --> Transform: core below 50% HP
    Transform --> Shielded2: 4 new moons (8% HP), wider and faster orbit
    Shielded2 --> Exposed2: last moon destroyed
    Exposed2 --> Destroyed: HP 0
    Destroyed --> [*]: Oracle unlocked
    note right of Shielded: core takes 25% damage
```

### Pattern glossary

| Pattern | What it does | Used by |
|---|---|---|
| `spiral` | Rotating multi-arm spiral (a counter-spiral from the second Hexarch onward) | HEXARCH, THE MAW, SERAPH |
| `fan` | Aimed fan of 9+ bullets | HEXARCH |
| `flower` | Alternating rings that accelerate | HEXARCH |
| `curtain` | Falling rows with a gap that tracks you | HEXARCH |
| `orbs` | Large orbs that burst into rings | HEXARCH, THE MAW |
| `sweep` | Twin streams sweeping back and forth | HEXARCH |
| `walls` | Columns sliding in from the sides with one gap | LATTICE |
| `crossfire` | Aimed shots from both screen edges | LATTICE |
| `seekers` | Five homing bullets (1.6s of tracking) | LATTICE, SERAPH |
| `mines` | Thrown mines that slow down and burst | LATTICE |
| `stream` | Tight aimed stream with a slight wobble | LATTICE, THE MAW |
| `gapring` | Dense ring with a rotating gap | LATTICE, THE MAW, SERAPH |
| `petal` | Eight-petal bursts at staggered speeds | THE MAW |
| `summon` | Calls drones and shards, plus an aimed fan | THE MAW |
| `wings` | Two streams sweeping from the wingtips | SERAPH |
| `rain` | Bullets falling across the whole screen | SERAPH |
| `lances` | Three aimed lines of fast heavy bullets | SERAPH |
| `halo` | A ring that slows, stops and shatters | SERAPH |
| `moonfire` | Each moon fires a 3-way fan outward. Once the core is exposed, the core adds rotating rings | ORRERY |

---

## Sector hazards

Beating a boss moves you to the next sector. Each sector changes the palette, shifts the music's key and brings its own hazard.

| Sector | Hazard(s) |
|---|---|
| 1 | None |
| 2 | **Debris Field**: destructible asteroids that soak up shots and hurt on contact (they don't hold up wave clears) |
| 3 | **Ion Storm**: lightning columns flash a warning for 1.15s, then strike for 0.35s, hitting you and enemies alike |
| 4 | **Gravity Rift**: a drifting vortex that pulls you and bends enemy bullets |
| 5+ | Combinations: Debris + Ion, then Ion + Rift, then Debris + Rift, then all three, repeating |

---

## Pickups

| Pickup | Effect |
|---|---|
| **P** | Weapon power +1 (max 4); +5000 score when maxed |
| **H** | Repair 1 hull (disabled by the Cursed Core anomaly) |
| **B** | +1 bomb |
| **OD** | Overdrive for 6s: 2× fire rate, 1.5× damage |
| **TS** | Time stop for 3.5s: enemy bullets freeze |
| **PR** | Prism for 7s: shots home in and pierce +2 |
| **PG** | Purge: every enemy bullet becomes a gem |
| **SH** | Bubble: 5s of invulnerability |
| Gems | Score, scaled by wave, multiplier and Greed. The Prospector upgrade turns them into damage too |

---

## Anomalies

After the draft on waves 3, 8, 13… (Standard and Daily), you're offered 3 deals, or you can fly on.

| Anomaly | Deal |
|---|---|
| **Overcharge** | +1 weapon power now. Enemies get 15% more HP for the rest of the run. |
| **Blood Price** | Lose 1 max hull. Gain 2 random upgrade levels. |
| **Coin Flip** | Heads: 3 random upgrade levels. Tails: lose 1 hull right now. |
| **Shard Siphon** | +40 shards banked now. Enemy bullets 10% faster for the rest of the run. |
| **Devil's Bargain** | +2 rerolls and +1 banish. Enemies fire 15% faster for the rest of the run. |
| **Salvage Bay** | Full hull repair and +1 bomb. Costs 30% of your score. |
| **Cursed Core** | +40% damage for the rest of the run. Hull repair pickups stop working. |
| **Arms Dealer** | Trade away 1 random upgrade level for 2 levels of others. |
| **Prism Shard** | Gain a random Epic upgrade. Your bomb capacity drops to 1. |

---

## Meta-progression

```mermaid
flowchart LR
    RUN([Run ends]) --> SH["Data Shards<br/>(10 + score/2000 + 5·wave + 25·bosses)<br/>× heat × mode"]
    SH --> HG[Hangar]
    HG --> PK[Permanent perks]
    HG --> LC[Upgrade licences]
    LC --> POOL[(Draft pool)]
    PK --> START[Starting stats<br/>rerolls · bombs · power · hull]
    PK --> DRAFT[Draft rules<br/>4th card · banishes]
    RUN --> ACH{Achievements}
    ACH --> SH
    ACH --> SHIPS[Ship unlocks<br/>Hive · Revenant]
    RUN --> REC[(Records: top 10)]
    RUN --> DAILY[(Daily best)]
    PLAY([Every spawn / draft]) --> CODEX[(Codex discoveries)]
```

### Hangar perks

| Perk | Effect | Levels | Cost per level |
|---|---|---|---|
| **Spare Rerolls** | +1 starting reroll | 3 | 40 / 80 / 140 |
| **Quartermaster** | +1 starting bomb | 2 | 60 / 150 |
| **Calibrated Guns** | Start at weapon power 2 | 1 | 120 |
| **Wide Field** | +25% pickup radius | 2 | 30 / 70 |
| **Reinforced Frame** | +1 starting hull | 1 | 220 |
| **Banisher** | +2 banishes per run | 2 | 90 / 180 |
| **Fourth Option** | Every draft offers 4 cards | 1 | 260 |

### Heat modifiers

Turn these on from the title screen. Each adds to a multiplier on both score and shards. With all six on, the multiplier is ×2.65.

| Modifier | Effect | Bonus |
|---|---|---|
| **Bullet Storm** | Enemies fire 35% faster | +30% |
| **Iron Hide** | Enemies have 50% more HP | +25% |
| **Swift Lead** | Enemy bullets 20% faster | +25% |
| **Brittle** | Max hull capped at 2 | +35% |
| **Famine** | Half as many drops | +20% |
| **Blind Draft** | One fewer card per draft | +30% |

## Ascension

Ascension is a permanent difficulty ladder that stacks with Heat. Each level adds one modifier, and every level up to the one you pick is active. Reaching **wave 15** at your highest unlocked level unlocks the next, up to 10. Pick your level with the − / + stepper on the title screen; it appears once Ascension 1 is unlocked. The Daily ignores Ascension.

| Level | Name | Adds | Score and shard multiplier |
|---|---|---|---|
| 1 | **Hardened** | Enemies have 15% more HP | ×1.15 |
| 2 | **Scarcity** | Start with 1 fewer reroll | ×1.30 |
| 3 | **Early Elites** | Elites appear from wave 3, and more often | ×1.45 |
| 4 | **Fury** | Bosses fire 15% faster | ×1.60 |
| 5 | **Thin Margins** | Hull repair drops are halved | ×1.75 |
| 6 | **Hunted** | Minibosses appear from wave 4 | ×1.90 |
| 7 | **Fragile** | Start with 1 less hull (minimum 1) | ×2.05 |
| 8 | **Velocity** | Enemy bullets 10% faster | ×2.20 |
| 9 | **Attrition** | 1 fewer bomb and shields recharge 50% slower | ×2.35 |
| 10 | **Null Heart** | Bosses arrive already in their second form | ×2.50 |

```mermaid
flowchart LR
    A0([Ascension 0]) -->|reach wave 15| A1[Ascension 1 unlocked]
    A1 -->|select it and reach wave 15| A2[Ascension 2]
    A2 --> DOTS[…]
    DOTS --> A10([Ascension 10: Null Heart])
    A1 -. "the − / + stepper picks any unlocked level" .-> SEL{{Active level L}}
    SEL --> MODS[Modifiers 1…L all apply]
    SEL --> MUL["Score × shards × (1 + 0.15·L)"]
```

## Null Tiers

Standard mode is endless. From **wave 21**, every 5 waves raise the Null Tier by 1 (21–25 is Tier 1, 26–30 is Tier 2, and so on). Each new tier adds one corruption at random, without repeats, until all 7 are active. Each tier also adds +25% to score and shards. The HUD shows `WAVE n · NULL t`, and the build list shows your active corruptions.

| Corruption | Effect |
|---|---|
| **Swarm Surge** | Waves spawn 25% more enemies |
| **Rebound** | Enemy bullets bounce off the side walls once |
| **Death Throes** | Every enemy fires a small ring when destroyed |
| **Plating** | All enemies take 15% less damage |
| **Overclocked Foes** | Enemies fire 15% faster |
| **Elite Tide** | Every enemy has a 50% chance to be an elite |
| **Entropy** | Your ultimate charges 30% slower |

## Ship mastery

Each ship earns mastery XP at the end of every run, including Daily runs and Trials:

`XP = round((10·wave + 40·bosses + kills/10) × (1 + 0.1·Ascension level))`

Levels unlock perks for that ship. Perks are switched off in the Daily and in Trials, so those stay fair. Each ship card on the title screen shows its mastery level, and the description lists your progress and unlocked perks.

| Level | XP needed | Perk |
|---|---|---|
| 1 | 150 | Mastery paint: an alternate colour, switched on the title screen |
| 2 | 400 | +1 starting reroll |
| 3 | 800 | Start at +1 weapon power |
| 4 | 1,400 | Ultimate starts half charged and charges 15% faster |
| 5 | 2,200 | Signature upgrade at the start of every run (below) |

| Ship | Mastery paint | Signature upgrade |
|---|---|---|
| **Striker** | `#ff8af0` | Overclock |
| **Lancer** | `#ffe14a` | Fan Array |
| **Warden** | `#ffd84a` | Satellite (+1) |
| **Phantom** | `#6fffd8` | Chrono Field |
| **Wrecker** | `#ff3b3b` | Fracture |
| **Hive** | `#7ab8ff` | Swarm Pods (+1) |
| **Revenant** | `#c56bff` | Weak Point |
| **Oracle** | `#ffe14a` | Graze Reactor |

```mermaid
flowchart LR
    RUN([Run ends]) --> XP["Mastery XP<br/>10·wave + 40·bosses + kills/10"]
    XP --> LV{{Level up?}}
    LV -- yes --> TOAST[Toast and game-over note]
    LV --> PERKS[Perks 1…L apply next run<br/>Standard and Boss Rush only]
    PERKS --> P1[Paint] & P2[+1 reroll] & P3[+1 power] & P4[Ultimate head start] & P5[Signature upgrade]
```

## Trials

Trials are hand-made challenge runs, opened with **Trials** on the title screen. Each one fixes the ship, mode and rules, and pays its shard reward the **first** time you clear it. Ascension and Mastery perks are off, and locked ships can be flown in their Trial. Clearing all seven earns the Trialmaster achievement.

| Trial | Ship | Mode | Rules | Goal | Reward |
|---|---|---|---|---|---|
| **Glass Act** | Striker | Standard | Starts with Glass Cannon (1 hull, 2.2× damage) | Clear wave 10 | 150 |
| **Hands Off** | Hive | Standard | No main gun; weapon cards never appear | Clear wave 8 | 150 |
| **Gauntlet** | Warden | Boss Rush | — | Beat 3 bosses | 200 |
| **Bullet Ballet** | Phantom | Standard | Heat: Bullet Storm + Swift Lead; no bombs at all | Clear wave 10 | 200 |
| **One Shot** | Lancer | Standard | Railgun; no rerolls or banishes | Clear wave 12 | 180 |
| **Null Dive** | Wrecker | Standard | Starts at wave 21 (Null Tier 1) in sector 5 with 6 random upgrades and power 3 | Clear wave 25 | 250 |
| **No Choices** | Revenant | Standard | 8 random upgrades; no drafts or anomalies, ever | Clear wave 10 | 220 |

```mermaid
stateDiagram-v2
    [*] --> TrialList: Trials button
    TrialList --> Setup: pick a trial
    Setup --> Play: fixed ship, weapon, heat and starting upgrades
    Play --> Draft: wave cleared (skipped in No Choices)
    Draft --> Play
    Play --> Complete: goal wave cleared
    Play --> Failed: hull 0
    Complete --> [*]: first clear pays the reward, plus mastery XP
    Failed --> [*]: mastery XP and stats still count
```

## Assist and accessibility

Settings:

| Setting | Effect | Cost |
|---|---|---|
| **Game speed** 100% / 85% / 70% | Slows the whole simulation: bullets, enemies and timers | Shards ×0.75 at 85%, ×0.5 at 70%. The run is marked "Assist" in Records |
| **High-contrast bullets** | Enemy bullets get a dark outline and a solid fill, so they stand out against busy effects | None |
| **Always show hitbox** | Shows your hitbox dot even when you're not focusing | None |
| Screen shake, particle effects | Turn off camera shake, or cut particles to a third | None |
| Music and sound volume | Separate volume sliders | None |

**Records** also shows lifetime stats: runs, kills, grazes, bosses beaten, waves cleared, best wave, shards earned, time played and Trials cleared.

### Achievements

| Achievement | Requirement | Reward |
|---|---|---|
| **Null Walker** | Reach Null Tier 3 (wave 31) | +300 shards |
| **Ascendant** | Unlock Ascension 5 | +250 shards |
| **Daily Grind** | Reach wave 10 in a Daily run | +120 shards |
| **Trialmaster** | Clear every Trial | +400 shards |
| **Clockwork Broken** | Defeat the Orrery | Unlocks the Oracle |
| **Signature Move** | Reach Mastery 5 with any ship | +300 shards |
| **Deep Run** | Reach wave 10 | Unlocks the Hive |
| **Untouched** | Beat a boss without being hit during the fight | Unlocks the Revenant |
| **Alchemist** | Own 3 evolutions in one run | +100 shards |
| **Brushfire** | Graze 500 bullets in one run | +60 shards |
| **Gauntlet** | Beat 3 bosses in Boss Rush | +150 shards |
| **Furnace** | Reach wave 10 with 3+ heat modifiers | +200 shards |
| **Into the Null** | Reach wave 20 | +250 shards |

---

## Scoring and shards

| Source | Value |
|---|---|
| Kill | Enemy score × multiplier × Greed (1.5ⁿ) × heat multiplier |
| Multiplier | +0.06 per kill (+0.3 for big ones), max ×32. It starts decaying after 2.5s without a kill and resets when you're hit |
| Graze | +20 × multiplier, plus ultimate charge (and Overdrive charge with Graze Reactor) |
| Gems | 10 × value × wave × max(1, multiplier/2) |
| Shards per run | `round((10 + score/2000 + 5·wave + 25·bosses) × heat × ascension × (1 + 0.25·null tier) × (Rush 1.2 / Daily 1.5) × assist (1 / 0.75 / 0.5))`. Trials also pay their reward on the first clear |
| Score multipliers | Greed (1.5ⁿ) × heat × ascension (1 + 0.15·L) × null tier (1 + 0.25·t) |

---

## Architecture

The 18 classic scripts share one global scope and load in numbered order. Every function is called at runtime, so only top-level statements depend on the order.

```mermaid
flowchart LR
    subgraph Foundation
        C00[00-core<br/>constants · RNG · storage]
        C01[01-state<br/>run state · ships · meta · heat · anomalies]
        C02[02-audio<br/>sfx · adaptive music]
    end
    subgraph Content
        C03[03-upgrades<br/>upgrades · evolutions · drafts]
        C04[04-spawners<br/>enemy & boss tables · waves]
    end
    subgraph Simulation
        C05[05-effects]
        C06[06-combat<br/>damage · kills · bombs]
        C07[07-firing<br/>weapons]
        C08[08-enemies<br/>behaviour · boss patterns]
        C09[09-update<br/>frame step]
        C13[13-hazards]
        C14[14-ultimates]
    end
    subgraph Presentation
        C10[10-render<br/>canvas · HUD]
        C11[11-ui<br/>overlays · hangar · codex]
        C12[12-input<br/>keys · touch · gamepad]
    end
    C15[15-main<br/>loop · PWA]
    C16[16-trials<br/>challenge runs]
    C17[17-content<br/>Orrery · Refractor · Oracle]
    C00 --> C01 --> C02 --> C03 --> C04 --> C05 --> C06 --> C07 --> C08 --> C09 --> C10 --> C11 --> C12 --> C13 --> C14 --> C15 --> C16 --> C17
```

### Frame loop

```mermaid
sequenceDiagram
    participant RAF as requestAnimationFrame
    participant Main as frame()
    participant Pad as pollPad()
    participant Upd as update(dt)
    participant Ren as render()
    RAF->>Main: timestamp
    Main->>Pad: read gamepad edges
    alt state == play
        Main->>Upd: dt (clamped to 33 ms)
        Upd->>Upd: spawn queue → player → shoot → ultimates → hazards
        Upd->>Upd: missiles · mines · turrets · drones
        Upd->>Upd: player bullets × enemies
        Upd->>Upd: enemy AI and boss patterns
        Upd->>Upd: enemy bullets × player / graze / absorb / drones
        Upd->>Upd: kill queue → pickups → effects → wave flow
    end
    Main->>Ren: draw
    Ren->>Ren: background · hazards · enemies · bullets · player · effects · HUD
    Main->>RAF: next frame
```

### What happens on a hit

```mermaid
flowchart TD
    HIT[Shot / beam / zap / explosion] --> SHLD{Bulwark shield up?}
    SHLD -- yes and not Rail --> BLOCK[Shot absorbed]
    SHLD -- no --> HURT["hurt(e, dmg)"]
    HURT --> TR{Boss transforming?}
    TR -- yes --> IGN[Ignored]
    TR -- no --> CRIT[Crit roll: Weak Point]
    CRIT --> HP{HP ≤ 0?}
    HP -- no --> FLASH[Hit flash]
    HP -- yes --> KQ[(Kill queue)]
    KQ --> KILL[onKill]
    KILL --> SC[Score · multiplier · gems · drops]
    KILL --> ULT[Ultimate charge]
    KILL --> CH[Arc Coil chain] --> HURT
    KILL --> VOL[Volatile Cores explosion] --> HURT
    KILL --> SPL[Splitter → shards]
    KILL --> MISC[Leech · Bloodrush · elite / miniboss loot]
    KILL --> BD{Boss?} --> BDOWN[Core broken]
```

The kill queue processes chain reactions iteratively, capped at 500 per frame, so explosions that trigger more explosions can't overflow the stack.

### Audio graph

```mermaid
flowchart LR
    SFX[One-shot oscillators<br/>and filtered noise] --> SB[sfxBus gain] --> OUT((destination))
    SEQ[16th-note scheduler<br/>124 BPM, 30 ms tick] --> V[Pad · arp · bass · kick · snare · hats]
    V --> MB[musBus gain] --> LP[Lowpass<br/>open in play · muffled in menus] --> OUT
    SET[Settings: volumes / mute] -.-> SB
    SET -.-> MB
    ST[Game state + boss + sector] -.-> SEQ
```

Music layers by intensity: **0**, title (pad and soft arpeggio); **1**, in a run (adds bass, kick, snare and hats); **2**, boss fights (16th-note arpeggio, busier hats, crash cymbal). The key shifts with each sector.

### Project structure

```
Nullstorm/
├── index.html          # markup and overlays; loads the scripts in order
├── css/style.css       # layout, overlays, cards, hangar, codex
├── js/
│   ├── 00-core.js      # W/H, helpers, seedable RNG, canvas fit, storage
│   ├── 01-state.js     # run state, ships, ultimates, meta, heat, achievements, anomalies
│   ├── 02-audio.js     # sfx and procedural synthwave
│   ├── 03-upgrades.js  # upgrades, weapons, evolutions, drafts
│   ├── 04-spawners.js  # bullets, enemy and boss tables, wave builder
│   ├── 05-effects.js   # particles, rings, gems, pickups
│   ├── 06-combat.js    # damage, kills, bombs, dash, pickup effects
│   ├── 07-firing.js    # weapon fire, flak, arc lightning
│   ├── 08-enemies.js   # enemy and boss behaviour
│   ├── 09-update.js    # per-frame simulation
│   ├── 10-render.js    # drawing and HUD
│   ├── 11-ui.js        # draft, anomalies, hangar, settings, records, codex
│   ├── 12-input.js     # keyboard, touch, gamepad
│   ├── 13-hazards.js   # sector hazards
│   ├── 14-ultimates.js # ship ultimates
│   ├── 15-main.js      # main loop, install prompt, service worker registration
│   ├── 16-trials.js    # Trials: setups, rules, completion
│   └── 17-content.js   # Orrery moons, Refractor, Reflector, Blinker, Oracle Rewind
├── manifest.webmanifest  # PWA manifest (name, colours, icons)
├── sw.js               # service worker: offline cache, versioned
├── icons/              # 192/512 app icons, maskable icon, Apple touch icon
├── docs/press/         # press kit: screenshots, gameplay GIF, store art, fonts
├── tools/              # build-itch.sh (itch.io zip), build-itch-art.py (store art)
├── .nojekyll           # serve files as-is on GitHub Pages
├── LICENSE             # MIT
├── README.md
└── CHANGELOG.md
```

---

## Saved data

Everything is saved in `localStorage` on the player's device. Nothing is sent anywhere.

| Key | Contents |
|---|---|
| `ns_meta` | Shards, perk levels, licences, achievements, codex discoveries, highest unlocked Ascension, mastery XP and paints, cleared Trials, lifetime stats |
| `ns_asc` | Selected Ascension level |
| `ns_runs` | Top 10 runs (score, wave, ship, mode, heat, ascension, date) |
| `ns_best` | Best wave per ship |
| `ns_hi` | All-time high score |
| `ns_daily` | Today's Daily key, best score and number of tries |
| `ns_heat` | Heat modifiers you've switched on |
| `ns_mode` / `ns_ship` | Last mode and ship |
| `ns_set` | Music and sound volume, screen shake, particle level, game speed, high-contrast bullets, hitbox |
| `ns_mute` | Mute toggle |

**Settings → Reset all progress** (click twice) clears shards, unlocks, records, codex discoveries and Daily history.

---

## Testing

Every change in this repo was checked with headless Chromium (Playwright). The checks:

- **Smoke runs:** a real run with random input, with any console error treated as a failure.
- **Invincible stress runs:** every weapon with stacked upgrades, all 7 ships and their ultimates, and every evolution forced on. These check for errors and that the frame rate holds at 60fps.
- **Boss checks:** forcing each boss, pushing it below 50% HP to trigger the second form, then killing it.
- **Determinism:** two separate Daily sessions must produce the same ship, weapon, kit and first draft card.
- **Simulated gamepad:** a stubbed `navigator.getGamepads` drives menus and gameplay.

Because the scripts share global scope, a test can drive game state directly, for example `page.evaluate("spawnBoss(4)")`.

---

## Deployment

The game is live on GitHub Pages, deployed from `main` at the repository root: https://cptnope.github.io/Nullstorm/. Any push to `main` redeploys it. A `.nojekyll` file tells Pages to serve the files exactly as they are, with no Jekyll build step. Any other static host works too.

The itch.io build is a zip of `index.html`, `css/`, `js/`, `icons/`, `manifest.webmanifest` and `LICENSE`, made by `sh tools/build-itch.sh`. It leaves out `sw.js`, because itch.io serves each upload from its own URL and the offline cache isn't needed there. Without it, the service worker registration fails quietly. Upload settings and store art are in the [press kit](docs/press/README.md).

---

## Support

Nullstorm is free, with no ads and no purchases. If you enjoy it, **[a donation on itch.io](https://cptnope.itch.io/nullstorm/donate)** helps more games get made. The **Sponsor** button at the top of this repository links to the same page, and so do the title screen and the side panel in the game.

Bugs and questions: [open an issue](https://github.com/CptNope/Nullstorm/issues) or email info@jeremyanderson.tech.

---

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Jeremy Anderson.

## Credits

Design and direction by **Jeremy Anderson** ([@CptNope](https://github.com/CptNope)). Built with Claude.
