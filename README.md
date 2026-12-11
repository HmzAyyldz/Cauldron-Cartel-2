Cauldron Cartel

Demo of a 3D interactive story and cybersecurity sim game made with Three.js and vanilla JS. All dialogue and UI inside the game are in Turkish.

Premise:

You play as Arthur Vance, a high school computer science teacher who gets diagnosed with terminal cancer while drowning in debt. Sitting on an air-gapped ThinkPad in his garage is a zero-day kernel exploit he found called "Cauldron". 

You can play through two completely different routes:
- Black Hat route: Team up with an ex-student (Jesse), convert an old RV into a Faraday-shielded server rig in the desert, sell exploits on the darknet, and try to stay ahead of your brother-in-law who works at FBI Cyber Crimes.
- White Hat route: Refuse to sell the exploit, turn it into a zero-knowledge security patch instead, deal with patent sabotage from your old company, and survive through bug bounties.

Design & Gameplay

I didn't want this to feel like a plain wall of text or an RPG cluttered with percentage bars. There are no visible "suspicion %" or "loyalty %" meters on screen—the game tracks things like OPSEC leaks, ego, and trust in the background and reflects them through dialogue, journal entries, and which ending you get.

- Procedural 3D scenes: Built the hospital room, garage workstation, desert RV, and underground data center directly with Three.js geometries and canvas textures instead of heavy external `.glb` models, so everything loads fast with zero missing assets.
- Arthurs notebook: Updates as you play with ink-style SVG sketches and personal notes based on your decisions.
- 2008 flip phone: Used for incoming encrypted texts and quick replies during missions.
- 3 mini sim tasks: Balancing generator heat vs. electromagnetic signal leaks in the Faraday RV, rerouting an FBI trace through proxy nodes before the timer runs out, and managing monthly mortgage/medication bills.
- Timed decisions: 8-second countdowns during tense standoffs, auto-save via `localStorage`, and 9 endings depending on how you play.
- Web Audio synth: All sound effects (heartbeats, paper flips, phone alerts, relay clicks) are generated procedurally in JS without external audio files.

Stack

- HTML5, CSS3, Vanilla JavaScript
- Three.js
- HTML5 Canvas & custom SVG portraits
- Web Audio API
