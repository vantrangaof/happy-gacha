# Happy Gacha ハッピーガチャ

A sunny 3D capsule machine for noticing the good stuff.

**Play it: https://happy-gacha.pages.dev**

![Opening a capsule: a happy message and a new toy hop out](docs/capsule.jpg)

## How it works

1. **Write 5 good things** that happened today, then press "Get 5 coins". You can do this once a day; unused coins carry over.
2. **Insert a coin**: click the machine, the button, or press Space. The coin drops in the slot, the crank turns and a capsule rolls out.
3. **Open the capsule**: click it or press Enter to get a random happy message and a toy.

![Today's good things: five boxes, five coins](docs/journal.jpg)

- Messages come in four rarities: Little cheer 55%, Happy idea 30%, Sunbeam 12%, Golden day 3%.
- 24 toys in three lines, each in several colours plus a very rare golden one: 114 to collect.
  - **Cute line**: bunny, bear, cat, chick, frog, ghost, penguin, piglet, panda.
  - **Unique line**: robot, alien, dino, octopus, mushroom, cactus, UFO, snail, toast.
  - **Legendary line** ✦: Sun Phoenix, Rainbow Whale, Star Dragon, Moon Bunny, Wish Puff, Lucky Cat. They float with a rainbow halo and orbiting stars. Each capsule has a 1 to 8% chance (rarer capsules give better odds), and one is guaranteed at least every 50 capsules.
- Repeats level a toy up from ★1 to ★5 (★3 earns a party hat, ★5 a crown).
- **Streaks and moods**: the happy calendar marks every day you write your good things, and you can pick a mood face for each day. Every 7-day streak earns 2 bonus coins, and one missed day a week is forgiven.
- **Photos**: add up to 3 photos a day. They are resized on your device and saved only in your browser.
- **Memory gacha**: a free capsule that brings back a past photo or good thing. Photos come up more often, and anniversaries (a week, a month, a year ago today) come first.
- The **good things jar** keeps every day's list. The **toy shelf** has a slot for every toy in every colour (114 in all) and shows each toy's level; tap one you've found to bring it to the stage.
- If the page closes mid-roll, the coin is refunded.
- **Install it** like an app ("Install app" button, or Add to Home Screen) and it works offline.
- **Keep it safe**: save a backup file and restore it on another browser or device.
- Music and sound effects are made in code.

<p><img src="docs/jar.jpg" alt="The good things jar with today's list" width="49%"> <img src="docs/shelf.jpg" alt="The toy shelf with found toys and silhouettes of missing ones" width="49%"></p>

## Privacy

Everything stays in your browser (`localStorage`, and IndexedDB for photos). There is no server, account, analytics or tracking, and your good things are never sent anywhere. Clearing site data resets the game, so save a backup now and then.

The only outside requests are three.js from cdnjs (pinned with a Subresource Integrity hash) and Google Fonts.

## Run locally

```sh
python3 -m http.server 5173
```

Then open http://127.0.0.1:5173/.

## Deploy (Cloudflare Pages)

No build step. Connect the repo, leave the build command empty and set the output directory to `/`.
`_headers` adds a strict Content Security Policy (no inline scripts, no framing) and other security headers.

## Files

- `index.html`: markup and styles
- `app.js`: game logic, 3D scene (three.js r128), sounds
- `sw.js`, `manifest.webmanifest`, `icon.svg`, `icons/`: installable app and offline support
- `_headers`: security headers for Cloudflare Pages
- `docs/`: screenshots
