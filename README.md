# Frosty Melting Snowman

A whole-class, Wheel of Fortune–style phrase game for Music Class (Frosty the Snowman). Pick a consonant and the wheel decides how many snowflakes it earns; once there are enough snowflakes, vowels unlock and must be bought (2 ❄️, then 1 more each time). Save Frosty from the sun!

**Play:** https://zatygold.github.io/frosty-melting-snowman/

## Project structure

```
index.html            Page markup and overlays (wheel, tour, toast)
css/
  base.css            Colours, fonts, layout shell, header, buttons
  scene.css           Frosty, the sun, speech bubble and melt effects
  setup.css           Start screen
  play.css            Board, word bank, keyboard, action buttons
  overlays.css        Spin wheel, how-to-play tour, toast
  results.css         Bonus round, results, confetti, score chips
  responsive.css      Phone and small-screen layout
js/
  main.js             Entry point: event listeners, snowfall, first render
  config.js           Phrases, wheel spaces, rules, tour text
  state.js            Game state and phrase / word-bank helpers
  utils.js            DOM, random and storage helpers
  templates.js        Reusable HTML snippets (buttons, choices, stars)
  sound.js            Web Audio sound effects
  frosty.js           Frosty SVG, moods and melting animation
  effects.js          Speech bubble, cheers, toast, confetti
  wheel.js            Spin wheel layout and animation
  tour.js             How-to-play walkthrough
  views.js            Screens and on-screen updates
  game.js             Game flow: letters, melting, bonus round, results
```

Common edits: phrases and rules live in `js/config.js`; phone layout in `css/responsive.css`.

## Running locally

The game uses JavaScript modules, so open it through a local server rather than double-clicking `index.html`:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Design notes

- **Voice:** a cheerful TV puzzle show the whole class plays together on a winter night.
- **Picture:** a big melting Frosty beside a tile board; the wheel spins in front for every consonant.
- **Colour and type:** navy night, cream tiles, pink / yellow / teal accents; Trebuchet MS.
- **Layout:** thin header, Frosty with lives and snowflakes on the left, board and keyboard on the right; stacked on phones.
