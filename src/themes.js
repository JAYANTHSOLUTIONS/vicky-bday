import { CONFIG as C } from "./config.js";

/* Each theme gives default chapter names and a few theme-specific words.
   Anything in CONFIG.labels overrides these names. */
export const THEMES = {
  rose: {
    id: "rose",
    labels: {
      letter: "The letter", love: "Why you shine", story: "Your journey", photos: "Memories",
      date: "Your day", places: "Your places", dreams: "Wishes for you", song: "Now playing", table: "The table"
    },
    coverEyebrow: "A letter for",
    loveEyebrow: "A bouquet of reasons",
    loveIntro: "Each reason becomes a flower in this bouquet.",
    dreamsLede: "Each seed carries a wish for the year ahead.",
    tableTitle: "Everything on this table is yours"
  },
  car: {
    id: "car",
    labels: {
      letter: "The letter", love: "Why you're unstoppable", story: "The road so far", photos: "Memories",
      date: "Your day", places: "Places you've been", dreams: "The road ahead", song: "Now playing", table: "The garage"
    },
    hide: ["places"],               // chapters this theme leaves out
    coverEyebrow: "A ride for",
    loveEyebrow: "Reasons you're unstoppable",
    loveIntro: "Every reason pushes the needle higher.",
    dreamsLede: "Every sign is a wish for the year ahead.",
    tableTitle: "Everything in this garage is yours",
    // per chapter: which stretch of the circuit the car drives, and where the camera looks: [x %, y %, scale]
    // (+x pans toward the left side of the photo, -x toward the right side)
    track: { cover: "start", letter: "esses", love: "esses", story: "back", photos: "start", date: "hairpin",
             places: "start", dreams: "back", song: "esses", table: "hairpin" },
    cam: {
      cover: [-8, 3, 1.04], letter: [-7, -9, 1.05], love: [-7, -10, 1.05], story: [7, -10, 1.05], photos: [-8, 4, 1.06],
      date: [6, 1, 1.05], places: [-8, 4, 1.06], dreams: [7, -10, 1.05], song: [-7, -10, 1.06], table: [5, 0, 1.03]
    }
  }
};

export const theme = THEMES[C.theme] || THEMES.rose;
export const label = (id) => (C.labels && C.labels[id]) || theme.labels[id];
