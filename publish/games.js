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
//   bestLabel  what the best number is, when it is not a score (default 'Рекорд')
const GAMES = [
  {
    title: 'Крылья огня',
    file: 'emberwing.html',
    blurb: 'Выбери одного из одиннадцати драконов и победи девять боссов на девяти уровнях.',
    cover: 'covers/emberwing.svg',
    color: '#c8382c',
    best: 'emberwing-best',
  },
  {
    title: 'Крылья огня 2',
    file: 'emberwing-2.html',
    blurb: 'Та же битва драконов в новом облике: сказочная графика и стеклянное меню.',
    cover: 'covers/emberwing-2.svg',
    color: '#2f6a9a',
    best: 'emberwing-best',
  },
  {
    title: 'Яйканоид',
    file: 'egganoid.html',
    blurb: 'Отбивай драконье яйцо сквозь стены замка, пока из него не вылупится дракончик.',
    cover: 'covers/egganoid.svg',
    color: '#2f8f4a',
    best: 'egganoid-best',
  },
  {
    title: 'Блокопад',
    file: 'blockfall.html',
    blurb: 'Складывай падающие блоки и собирай полные линии.',
    cover: 'covers/blockfall.svg',
    color: '#6a3fa0',
    best: 'blockfall-best',
  },
  {
    title: 'Небесный шар',
    file: 'sky-roller.html',
    blurb: 'Кати шар по трассам в облаках, уворачивайся от ловушек и собирай кристаллы.',
    cover: 'covers/sky-roller.svg',
    color: '#ff4f8b',
    best: 'skyroller.level',
    bestLabel: 'Уровень',
  },
];
