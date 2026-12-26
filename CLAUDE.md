# Castaway Critters: notes for Claude

The owner has never developed software. Explain plainly, avoid jargon, and reply in the language they write in (Danish). In-game text is English: the owner's children prefer it.

## Code
- `src/engine.js` rules and all balance numbers (`CFG`, no browser needed), `art.js` drawings shared with Castaway Cannons, `figures.js` the five critters and the buttons, `world.js` islands, sea colours and names, `sound.js` all sounds and `music.js` the tunes (made with code, no files), `app.js` screen, input and saving, `shell.html` HTML and CSS.
- `python3 tools/build.py` makes `build/dev/index.html`; adding `web` also makes `web/index.html`. Never edit those by hand.
- `node tools/check-balance.js aktiv|spam|halv|doven|idle` plays with a simulated player.
- `node tools/check-choices.js` measures whether choosing the right power move beats pressing all of them (should be above 1 on every boss).
- `node tools/check-days.js [minutes per session] [days]` plays three short sessions a day with breaks between, from stage 140, and prints progress per day.
- `node tools/check-endless.js [stage]` plays from the start to a far stage (default 3100) and prints hours per island.
- Existing saves must survive changes (key `idle-knapper-2` in `app.js`).

## Versions
- New work goes to the private Dev page: https://claude.ai/artifact/LSeMSQ5dE8CpEEPPf2oNyb (slug `9d723f7d-9aa4-4da3-8d5c-2121c3bb6a46`, file `build/dev/index.html` as `index.html`).
- Cloudflare Pages (project `castaway-critters`, https://critters.ottoj.me, DNS at Simply.com) serves the folder `web` from the branch `testers`, without a build step: same set-up as Castaway Cannons. Every push to `testers` goes live, so only do that when the owner says so: build with `web`, save on `main`, then push `main` to `testers`.
- Cloudflare has not reacted to pushes by itself so far. After pushing `testers` (only when the owner says so), check that a new deployment appears; if not, start one through the Cloudflare connection.
- iPhone from the Home Screen: the window is about 60 px shorter than the screen and iOS cuts everything below it, see `screenSize` in `app.js`. Keep all controls inside `h`.

## Design wishes from the owner
- Critter and button are one thing; each critter has its fixed button, and charge times differ a lot.
- Slamming the first critter is the standard behaviour; the slow power moves and levels are the variation. Moving critters around and collecting coins by hand were tried and dropped.
- Each critter has its own job (25 December): Octo works on everything but half on birds and fish; Boomer is for fish, Zappy for birds (wrong one does a quarter), Goldie gives money. Fish from stage 13, birds from 42.
- Bosses have ONE type for the whole fight (switching during the fight was tried and dropped the same day). The owner's idea, replacing plain armor: the same boss sits in a boat (Octo slams it to pieces), a submarine (Boomer) or a plane (Zappy), which takes all hits until it is broken. The right power move breaks about half of the vehicle (`crackKey`), never all of it; slamming does the rest. Then the boss stays on the water for the rest of the fight (it must NOT get a new vehicle: tried and dropped); the first 5 seconds it is dizzy and takes double damage. Frosty cannot freeze a vehicle. A power move can take at most a tenth of a boss's health (`capPower`), so it never dies from one shot, unless the team is far stronger: then everything is smashed at once (`over`). Pressing all power moves at once must not be the best way to play.
- Boomer's and Zappy's power moves are counted from the damage of the whole team, so both stay useful all game.
- Easy stages (25 December): after a boss, if the next one can be smashed at once, the team sails straight to it (`E.next`); after three in a row ("Tailwind!") it jumps to whole islands already reached, further each time. Skipped stages still pay coins. Never start at a later stage.
- Endless islands (`src/world.js`): look, sea colours and name come from the island number, so everybody gets the same ones; changing lists or salts there renames islands players have already seen. The island grows from the horizon and is reached when the giant on every 100th stage is beaten (landing scene, which waits until the player presses "Sail on!"; the name stays a secret until then). The game never ends (25 December): when numbers get too big, everything is measured in a bigger unit (`BIG`, `E.norm`, `g.z`), so never compare or show a coin/health number without going through `E` and `fmt`.
- Every boss has a silly name that hints at its type (`bossName`), also from its number. It has no effect on the game. Critter names always stand beside their level.
- Start with one critter on one button, add the rest along the way.
- Enemies in one line, smaller towards the back, so the next one is clear.
- Easy stages must fly by after starting over. An overpowered team is fine: the wall just moves.
- Drifting crates, sometimes with a pearl (a surprise). An extra strong monster on every 100th stage.
- Start screen, sound (on/off), a pause menu with "How to play", and coins for time away were added 25 December. "Test speed" only exists on the Dev page (`DEV`). The owner likes the pace of the Tailwind jumps: leave it.
- Pace (26 December): the owner got stuck around stage 140, starting over helped too little and a night away was not felt. Goal: putting the game down until the next day must be a significant step forward. So critters dive for pearls while away (one per 2 hours, at most 6, working right away; coins at full pace for up to 12 hours), every second new boss gives 2 pearls and giants 5 (`bossPearls`). Coins alone hardly move the wall, pearls do (about 4 stages each). Older saves got the difference once (`settle`). Measure with `node tools/check-days.js` before touching any of this.
- Holding a price down buys faster and faster, up to 100 levels at a time: far out a run needs thousands of levels.
- Every critter is based on its own animal, still simple and abstract (25 December): Octo octopus, Frosty a sleepy walrus with icicle tusks and a woolly hat, Boomer a grumpy turtle in a hard hat with a bomb for a shell (no headband or mask: that looks like a known cartoon), Goldie crab, Zappy a cheeky electric eel. They blink now and then. The owner likes Octo, Goldie, the boat and the plane as they are. In the submarine the boss sits in the hatch, and only the lower half of the hull is under water.
- Sound (25 December): the owner found it artificial that monsters popped with a sound while the shots were silent, but worries about too much sound at once. Five different shot sounds were tried the same day and got too crowded; now a shot is one faint tick, and if that is still too much the owner wants it removed. The sound for buying levels was too piercing at first: keep it low and soft. `sound.js` keeps small sounds in the back (see the note at the top there).
- Music (25 December, asked for by the owner): `music.js`, our own notes, one calm tune and one for bosses that put up a fight. Quiet, and steps aside for big sounds. Sound and music can be turned off separately.
- Same playful cartoon style as Castaway Cannons, but it must not feel like a copy of Best Fiends Forever.
