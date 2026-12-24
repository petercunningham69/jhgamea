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
    saves: ['jackson-hi', 'jackson-unlock'],            // cleared by Reset progress on the menu
    progress: s => +s('jackson-hi') ? 'Best score: ' + (+s('jackson-hi')).toLocaleString('en-IE') : '25 levels'
  },
  {
    id: 'christmas',
    title: ['Snow Globe', 'Heist'], short: 'Christmas',
    blurb: 'Humbug has stolen Christmas. Get it back!',
    art: 'art/christmas.png', pixelArt: true, focus: '82%', focusTall: '98%',
    label: 'art/christmas-label.webp',
    shell: '#c92a35', letters: ['#ffffff', '#ff5a50', '#0e4a22'],
    saves: ['jxmas-hi', 'jxmas-reached', 'jxmas-unlock'],
    progress: s => +s('jxmas-reached') ? 'Door ' + (+s('jxmas-reached') + 1) + ' of 15 is open' : '15 levels'
  },
  {
    id: 'temple-dash',
    title: ['Temple', 'Dash'], short: 'Temple Dash',
    blurb: 'He\u2019s right behind you. Run!',
    art: 'art/temple-dash.webp', pixelArt: false, focus: '72%', focusTall: '84%',
    label: 'art/temple-dash-label.webp',
    shell: '#2f8f86', letters: ['#ffffff', '#9ff0dc', '#0f4650'],
    saves: ['jh-dash'],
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
    saves: ['jh-kart'],
    progress: s => { let t = {}; try { t = JSON.parse(s('jh-kart') || '{}').tro || {} } catch (e) {}
      const n = Object.values(t).filter(p => p <= 3).length;
      return n >= 7 ? 'Trophies on all 7 tracks!' : n ? n + ' of 7 trophies won' : '7 tracks' }
  },
  {
    id: 'sky-islands',
    title: ['Sky', 'Islands'], short: 'Sky Islands',
    blurb: 'Rescue the Sparklings. Beat Grumblecloud!',
    art: 'art/sky-islands.webp', pixelArt: false, focus: '62%', focusTall: '66%',
    label: 'art/sky-islands-label.webp',
    shell: '#2a6fd6', letters: ['#ffffff', '#ffd23f', '#123a7a'],
    saves: ['jh-sky-islands'],
    progress: s => { let p = {}; try { p = JSON.parse(s('jh-sky-islands') || '{}') } catch (e) {}
      const d = Object.keys(p.done || {}).length, n = Object.values(p.spk || {}).reduce((a, b) => a + b.length, 0);
      return d >= 5 ? 'All 5 worlds saved! ' + n + ' of 25 Sparklings' : d ? d + ' of 5 worlds, ' + n + ' Sparklings' : '5 worlds' }
  }
];
