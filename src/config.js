/* =====================================================================
   ✏️  EDIT YOUR CONTENT HERE — everything on the site comes from CONFIG.
   The text below is sample content. Leave any list empty ([]) or any
   text blank ("") and that chapter shows its quiet empty state instead.

   Photos: put image files in  public/photos/  and use  src: "photos/1.jpg"
   Music:  put mp3 files in    public/music/  and list them in music.tracks below
   Background art lives in     public/assets/ (swap the .webp files to restyle)
   ===================================================================== */
export const CONFIG = {
  // 🎨 Look of the whole site:  "car"  (night road, sports car)  or  "rose"  (linen, roses, letter)
  theme: "car",

  badge: "2L",                      // little logo, top-left
  recipient: "Vigneshwaran",        // big word on the cover
  closing: "Your friend",           // line under the envelope…
  from: "Jayanth",                  // …followed by this name
  sealInitial: "L",                 // letter pressed into the wax seal

  // Chapter names — leave empty to use the theme's names, or set any of:
  // letter, love, story, photos, date, places, dreams, song, table   e.g. { love: "Why you rock" }
  labels: {},

  letter: {
    greeting: "Happy Birthday Vigneshwaran",
    paragraphs: [
      "Another year, another chapter — and you've written this one with so much grit and heart.",
      "Look at how far you've come: the goals you chased, the risks you took, the things you learned the hard way and kept going anyway.",
      "This little collection is a reminder of all of it, and of everything still ahead of you. Take your time and open each piece."
    ],
    signoff: "Cheering for you, always,",
    signature: "Your friend Jayanth"
  },

  reasons: [                        // "Why you shine" — each becomes a rose in the bouquet
    "You never give up, even when the odds say you should.",
    "You make hard work look like a habit, not a chore.",
    "You lift the people around you while you climb.",
    "You keep learning, and it shows in everything you do.",
    "You turn every setback into a comeback."
  ],

  // Shown with fireworks after the last reason's rose blooms
  finale: {
    enabled: true,
    eyebrow: "Today is all about you",
    title: "Happy Birthday Machi",
    subtitle: "Here's to your best year yet"
  },

  story: [                          // "Your journey" — one notebook page each
    { when: "The beginning", title: "The first big step", text: "New city, new start, and a whole lot of courage nobody saw coming." },
    { when: "The breakthrough", title: "When it clicked", text: "All those late nights finally paid off — and you proved to yourself what you're capable of." },
    { when: "Today", title: "Still rising", text: "You're not at the top yet, and that's the exciting part. The best chapters are still unwritten." }
  ],

  photos: [                         // "Memories" — leave src "" for a soft placeholder
    { src: "photos/image1.jpeg", caption: "My favorite memory" },
    { src: "photos/image2.jpeg", caption: "first day at work" },
    { src: "photos/image3.jpeg", caption: "last birthday" }
  ],

  // "Your day" — the birthday (YYYY-MM-DD); the counter shows days lived so far
  date: { iso: "2004-12-05", label: "The day you arrived" },

  places: [                         // "Your places" — x / y are 0–100 on the little map
    { name: "Hometown", note: "Where the big dreams started.", x: 24, y: 40 },
    { name: "College", note: "Where you found your path.", x: 72, y: 26 },
    { name: "First office", note: "Where the dreams turned into work.", x: 56, y: 70 }
  ],

  wishes: [                         // "Wishes for you" — one per tap on the dandelion
    "May this year bring the promotion you've been working toward",
    "May every late night turn into something you're proud of",
    "New skills, new doors, new heights",
    "May you lead the room you once dreamed of entering",
    "Good health, steady growth, and courage for every leap",
    "May you build the career you imagine — one brave step at a time"
  ],

  // Background music playlist — starts when the cover is tapped, plays in order and loops.
  // She can switch songs in the "Now playing" chapter; the top-right button mutes everything.
  // Put mp3 files in public/music/ and list them here (one song or many).
  music: {
    volume: 0.7,
    tracks: [
      { src: "music/shaitaan.mp3", title: "Shaitaan", artist: "Anirudh Ravichander, Romy, Vivek, Super Subu" },
      { src: "music/tiger-muthuvel-pandian.mp3", title: "Tiger Muthuvel Pandian", artist: "Anirudh Ravichander, M.S Krsna" },
      { src: "music/Ashley’s Flashback (Climax Scene) Re-Imagined Bethlehem Kudumba Unit Mr. Manglish.mp3", title: "Ashley’s Flashback (Climax Scene) Re-Imagined", artist: "Bethlehem Kudumba Unit, Mr. Manglish" }
    ]
  },

  // Game-like sound effects on buttons and objects
  sounds: { enabled: true, volume: 0.6 }
};
