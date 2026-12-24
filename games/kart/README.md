# Jackson & Harrison: Kart Rally

A blocky 3D kart racer for Jackson and Harrison. Pick a brother and race Humbug, the Guardian, Snappy the croc and Frosty over 3 laps.

**Tracks (7):** Tomb Raceway, Jungle River, Humbug's Mountain (icy patches), Sky Ruins (no walls, and jumps over gaps), Crystal Mine (lava river, runaway mine carts), Candy Kingdom (slippery icing, bouncing gumballs you can drive under) and Moon Base (low gravity, falling meteors).
Finish in the top 3 on a track to open the next one. Trophies and best times are saved on each device.

**On the road:** hold accelerate to drive. Yellow pads speed you up, red pads slow you down, and a well-timed jump hops over red pads and coconuts.
Hold jump while turning to drift: keep it held until the sparks turn blue, then orange, and let go for a turbo.
Drive through **?** boxes for a turbo, a coconut to drop, a snowball that chases the kart in front, a shield, or a golden relic.

| | Touch | Keyboard | Controller |
|---|---|---|---|
| Accelerate | Go button | Up (or W) | Right trigger (R2) |
| Steer | ◀ ▶ buttons | Left / Right (or A / D) | Stick or D-pad |
| Jump / drift | Jump button | Space or Shift | A / Cross or R1 |
| Brake | Brake button | Down | Left trigger (L2) |
| Use item | Round item button beside Jump | X | B, X, Y or L1 |
| Pause | Pause button | P or Esc | Start / Options |

## Tricks and dangers

- **Ramp trick:** press jump on a ramp to roll in the air and land with a boost.
- **Slipstream:** tuck in behind another kart for about a second to be pulled along.
- **Super drift:** keep drifting past blue and orange until the sparks turn pink.
- **Dangers** (look for the yellow warning signs): rolling boulders on Tomb Raceway, falling coconuts on Jungle River, giant snowballs on Humbug's Mountain, and wind on Sky Ruins that pushes you sideways.

## Two players

**Same screen** (a tablet, laptop or TV): the screen splits in two. On a keyboard, the first player uses W A S D, Space to jump and E for items; the second uses the arrow keys, Right Shift to jump and Enter for items. Two controllers work too, one each. On a tablet, each player gets their own buttons on their half.

**2 phones** (both on the same wifi): one phone taps *2 phones → Make a room* and gets a 4-letter code; the other taps *2 phones*, types the code and taps *Join*. The first phone picks the track and starts the race, and runs it; the other phone sends its controls and shows the race. Each phone keeps its own trophies.
The phones find each other through the free PeerJS service (loaded from jsdelivr only when you tap *2 phones*), then talk directly. 2 phones needs the JHgames site; it does not work inside the Claude preview.

Easy mode gently steers you back onto the road. Hard mode turns that off and makes the rivals faster.

Each track has its own song in `music/` (track1.mp3 Tomb Raceway, track2.mp3 Jungle River, track3.mp3 Humbug's Mountain, track4.mp3 Sky Ruins; for now Crystal Mine shares track 1, Candy Kingdom track 2 and Moon Base track 4). A song loads only when its track is picked, loops, and speeds up a little on the final lap.

The game is `index.html`. `three.min.js` is the three.js 3D library (MIT licence, see `three-LICENSE.txt`).
There is nothing to build: any web host can serve the folder as it is.
