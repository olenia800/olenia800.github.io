// The library shows one box for every entry in this list, in this order.
//
// To add a game:
//   1. Put its .html file in this folder.
//   2. Add an entry below. Only title and file are required.
//   3. In the game's HTML, just before </body>, add:  <script src="library.js"></script>
//      That gives it the way back here: a Library button, hold L, or hold Select on a controller.
//
//   title  name on the shelf
//   file   the game's file name, in kebab-case (sky-roller.html); capitals matter once it is on the NAS
//   blurb  one short line about the game
//   cover  box art, 3:4 portrait (600 x 800 is ideal), SVG or PNG; without it the box shows the title
//   color  colour of the box's spine
//   best   the localStorage key where the game keeps its best score
//   bestLabel  what the best number is, when it is not a score (default 'Best score')
const GAMES = [
  {
    title: 'Крылья огня',
    file: 'emberwing.html',
    blurb: 'Pick one of eleven dragons and beat nine bosses on nine levels.',
    cover: 'covers/emberwing.svg',
    color: '#c8382c',
    best: 'emberwing-best',
  },
  {
    title: 'Крылья огня 2',
    file: 'emberwing-2.html',
    blurb: 'The same dragon battle, repainted: smooth storybook art and a glass HUD.',
    cover: 'covers/emberwing-2.svg',
    color: '#2f6a9a',
    best: 'emberwing-best',
  },
  {
    title: 'Egganoid',
    file: 'egganoid.html',
    blurb: 'Whack a dragon egg through castle walls until it hatches.',
    cover: 'covers/egganoid.svg',
    color: '#2f8f4a',
    best: 'egganoid-best',
  },
  {
    title: 'Blockfall',
    file: 'blockfall.html',
    blurb: 'Stack the falling blocks and clear full lines.',
    cover: 'covers/blockfall.svg',
    color: '#6a3fa0',
    best: 'blockfall-best',
  },
  {
    title: 'Sky Roller',
    file: 'sky-roller.html',
    blurb: 'Roll a ball along tracks in the sky, dodge traps and collect gems.',
    cover: 'covers/sky-roller.svg',
    color: '#ff4f8b',
    best: 'skyroller.level',
    bestLabel: 'Level',
  },
];
