# Castaway Critters: notes for Claude

The owner has never developed software. Explain plainly, avoid jargon, and reply in the language they write in (Danish). In-game text is English: the owner's children prefer it.

## Code
- `src/engine.js` rules and all balance numbers (`CFG`, no browser needed), `art.js` drawings shared with Castaway Cannons, `figures.js` the five critters and the buttons, `app.js` screen, input and saving, `shell.html` HTML and CSS.
- `python3 tools/build.py` makes `build/dev/index.html`; adding `web` also makes `web/index.html`. Never edit those by hand.
- `node tools/check-balance.js aktiv|spam|halv|doven|idle` plays with a simulated player.
- `node tools/check-choices.js` measures whether choosing the right power move beats pressing all of them (should be clearly above 1 on every boss, about 2 on average).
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
- Bosses have ONE type for the whole fight (switching during the fight was tried and dropped the same day). The owner's idea, replacing plain armor: the same boss sits in a boat (Octo slams it to pieces), a submarine (Boomer) or a plane (Zappy), which takes all hits until it is broken. Then the boss lies dizzy in the water for a few seconds and takes far more damage; Frosty makes that last longer, but cannot freeze a vehicle. The key itself does little damage. A boss can lose at most half its health per vehicle (giants a third), so it never dies in one go, unless the team is far stronger: then everything is smashed at once (`over`). Pressing all power moves at once must not be the best way to play.
- Boomer's and Zappy's power moves are counted from the damage of the whole team, so both stay useful all game.
- Agreed next, not built: beating a boss in one hit jumps to the next boss (longer jumps in a row), and endless islands made from their number that grow from the horizon and are reached at every 100th stage, with new colours.
- Start with one critter on one button, add the rest along the way.
- Enemies in one line, smaller towards the back, so the next one is clear.
- Easy stages must fly by after starting over. An overpowered team is fine: the wall just moves.
- Drifting crates, sometimes with a pearl (a surprise). An extra strong monster on every 100th stage.
- Same playful cartoon style as Castaway Cannons, but it must not feel like a copy of Best Fiends Forever.
