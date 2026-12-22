# FAZID

A personal story experience built with React, Vite, Tailwind CSS, Motion, Canvas Confetti, and Lucide React.

## Story navigation

The story is presented one section at a time. Use the fixed Back and Next controls to move between screens; the section transition does not reload the page.

The YES/NO result appears on Faith's screen. Because this is a static site, it does not automatically send answers to Zidane. The result includes a share button, which opens the device's share sheet or copies a ready-to-send message when sharing is unavailable.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it locally with `npm run preview`.

## Add your photos

The gallery is currently mapped to the five photographs in `public/assets/images/`:

- `IMG-20261124-WA0058.jpg`
- `IMG-20261218-WA0055.jpg`
- `IMG-20261218-WA0058.jpg`
- `IMG-20261218-WA0059.jpg`
- `IMG_20261222_203455_174.jpg`

To swap a photo or personalize its caption, update the matching entry in `src/components/MemoriesSection.jsx`. A labeled placeholder appears if a mapped image is missing.

## Optional music

Use **Add a song** to choose an audio file from your device or play the preloaded “Sure Thing” by Miguel. Press Play in Spotify's embed to start the preview; open the track in Spotify for full playback. Closing the player panel won't stop playback. Paste a Spotify track, album, playlist, or episode link to replace it. Local audio stays in the current browser session. Neither source autoplays.

## Deploy

Run `npm run build` and deploy the generated `dist/` folder to a static host such as Netlify or GitHub Pages. For GitHub Pages projects served from a repository subpath, set Vite's `base` option in `vite.config.js` to that repository path before building.
