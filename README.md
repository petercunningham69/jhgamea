# JHgames

Jackson and Harrison's game collection: one menu, every game. It is plain files with nothing to build, so any web host can serve it.

- `index.html` is the menu
- `games.js` is the list of games on the menu
- `games/<name>/` holds each game
- `art/` holds each game's background picture and cartridge label
- `shared/home.js` adds the "All games" button inside each game

## Add a game

1. `node add-game.mjs <folder with the game> <short-name>`
2. Put a wide background picture and a square label in `art/`
3. Copy a block in `games.js` and change the words, colours and file names. List the game's saved keys in `saves`, so "Reset progress" clears them too

## Update a game

Run the same `add-game.mjs` command again with the newer folder. The menu stays as it is.

Progress is saved on each device. Temple Dash and Kart Rally include three.js (MIT, see its licence file); the lettering font is Pixelify Sans (OFL, see `shared/`).
