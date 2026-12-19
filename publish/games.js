// The library shows one box for every entry in this list, in this order.
//
// To add a game:
//   1. Put its .html file in this folder.
//   2. Add an entry below. Only title and file are required.
//   3. In the game's HTML, just before </body>, add:  <script src="library.js"></script>
//      That gives it the way back here: a Library button, hold L, or hold Select on a controller.
//
//   title  name on the shelf
//   file   the game's file name; capitals matter once it is on the NAS
//   blurb  one short line about the game
//   cover  box art, 3:4 portrait (600 x 800 is ideal); without it the box shows the title
//   color  colour of the box's spine
//   best   the localStorage key where the game keeps its best score
const GAMES = [
  {
    title: 'Крылья огня',
    file: 'Emberwing.html',
    blurb: 'Pick one of eleven dragons and beat nine bosses on nine levels.',
    cover: 'covers/emberwing.png',
    color: '#c8382c',
    best: 'emberwing-best',
  },
  {
    title: 'Крылья огня: Сказка',
    file: 'emberwing-modern.html',
    blurb: 'The same dragon battle, repainted: smooth storybook art and a glass HUD.',
    color: '#d88a2c',
    best: 'emberwing-best',
  },
  {
    title: 'Egganoid',
    file: 'Egganoid.html',
    blurb: 'Whack a dragon egg through castle walls until it hatches.',
    cover: 'covers/egganoid.png',
    color: '#2f8f4a',
    best: 'egganoid-best',
  },
  {
    title: 'Blockfall',
    file: 'Blockfall.html',
    blurb: 'Stack the falling blocks and clear full lines.',
    cover: 'covers/blockfall.png',
    color: '#6a3fa0',
    best: 'blockfall-best',
  },
];
