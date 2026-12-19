/* THE GAME LIST. Each block is one cartridge on the menu, in this order.
   To add a game: put its folder in /games, its art in /art, and add a block here.
   (node add-game.mjs does the folder and the button for you. See README.md) */
window.GAMES = [
  {
    id: 'treasure',                       // folder name inside /games
    title: ['The Secret', 'Treasure'], short: 'Treasure',    // one or two short lines
    blurb: 'Find the relics. Grab the gold!',
    art: 'art/treasure.png', pixelArt: true, focus: '80%', focusTall: '97%',
    label: 'art/treasure-label.webp',
    shell: '#d9822b', letters: ['#ffe23a', '#ff9a1e', '#a8260f'],
    progress: s => +s('jackson-hi') ? 'Best score: ' + (+s('jackson-hi')).toLocaleString('en-IE') : '17 levels'
  },
  {
    id: 'christmas',
    title: ['Snow Globe', 'Heist'], short: 'Christmas',
    blurb: 'Humbug has stolen Christmas. Get it back!',
    art: 'art/christmas.png', pixelArt: true, focus: '82%', focusTall: '98%',
    label: 'art/christmas-label.webp',
    shell: '#c92a35', letters: ['#ffffff', '#ff5a50', '#0e4a22'],
    progress: s => +s('jxmas-reached') ? 'Door ' + (+s('jxmas-reached') + 1) + ' of 12 is open' : '12 levels'
  },
  {
    id: 'temple-dash',
    title: ['Temple', 'Dash'], short: 'Temple Dash',
    blurb: 'He\u2019s right behind you. Run!',
    art: 'art/temple-dash.webp', pixelArt: false, focus: '72%', focusTall: '84%',
    label: 'art/temple-dash-label.webp',
    shell: '#2f8f86', letters: ['#ffffff', '#9ff0dc', '#0f4650'],
    progress: s => { let d = 0; try { d = JSON.parse(s('jh-dash') || '{}').done || 0 } catch (e) {}
      return d >= 5 ? 'All 5 worlds finished!' : d ? 'World ' + (d + 1) + ' of 5 is open' : '5 worlds' }
  },
  {
    id: 'kart',
    title: ['Kart', 'Rally'], short: 'Kart Rally',
    blurb: 'Ready, steady\u2026 race!',
    art: 'art/kart.webp', pixelArt: false, focus: '62%', focusTall: '70%',
    label: 'art/kart-label.webp',
    shell: '#c9342a', letters: ['#ffe23a', '#ff9a1e', '#5a1408'],
    progress: s => { let t = {}; try { t = JSON.parse(s('jh-kart') || '{}').tro || {} } catch (e) {}
      const n = Object.values(t).filter(p => p <= 3).length;
      return n >= 4 ? 'Trophies on all 4 tracks!' : n ? n + ' of 4 trophies won' : '4 tracks' }
  }
];
