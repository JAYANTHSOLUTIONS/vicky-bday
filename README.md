# A letter for you — birthday website (React + Vite)

## Run it
```bash
npm install
npm run dev        # open the link it prints (works on your phone on the same Wi-Fi)
npm run build      # makes the final site in dist/
```
Upload the `dist/` folder to Netlify (drag & drop), Vercel or GitHub Pages.

## Themes
Set `theme` at the top of `src/config.js`:
- `"car"` — race-circuit background (`public/assets/circuit.webp`, wide screens use `circuit-wide.webp`) with cars driving the track, ENGINE START cover, rev gauge (tap to rev — one gear per reason, needle never sits still), LED scoreboard for "Your day", highway-sign wishes, spinning tyre + timeline player for "Now playing". Leaves out "Places" (`hide` in `src/themes.js`)
- `"rose"` — linen table, roses, envelope with wax seal, bouquet, dandelion, vinyl (uses the other images in `public/assets/`)

Garage icons (car theme) are `public/icons/<chapter>.webp` — letter, love, story, photos, date, places, dreams, song. Replace any file to change its icon.

In `src/themes.js` → `car`: `track` picks which stretch of the circuit the car drives in each chapter, `cam` sets where the camera looks. The track lines themselves are traced from the photo in `src/components/Circuit.jsx` (`TRACKS`) — retrace them if you swap the circuit image.

## Put in your own content
Edit **`src/config.js`**. Everything (names, letter, reasons, story, photos, date, places, dreams, song) comes from there.
Leave a list empty (`[]`) to show that chapter's empty state.

- Photos → put files in `public/photos/` and use `src: "photos/1.jpg"`

## Sounds
- Music → put mp3 files in `public/music/` and list them in `src/config.js` → `music.tracks` (title + artist for each). They play in order and loop; she can switch songs in "Now playing". The music starts when the cover is tapped.
- Most sound effects are made in code in `src/sound.js` — change pitches, lengths or loudness (`BOOST`) there.
- Two are recordings in `public/sfx/`: the clock tick (`tick-1.mp3`, `tick-2.mp3`, on "Your day") and the wish sparkle (`wish.mp3`, on "Our dreams"). Swap those files to change them; their volumes are in `FILES` at the top of `src/sound.js`.
- Turn effects off or change their volume in `src/config.js` → `sounds`. The music button (top-right) switches all sound on or off.

## Change the look
- `public/assets/linen.webp` — the empty tablecloth
- `public/assets/flowers-top.webp`, `flowers-bottom.webp` — the flower and prop layers (transparent PNG/WebP)
- `public/assets/rose*.webp` — roses used in the bouquet
- Camera movement per chapter → `pose` values in `src/App.jsx` (`[x%, y%, scale]` for top and bottom layers)
- Colors and fonts → top of `src/styles.css`
