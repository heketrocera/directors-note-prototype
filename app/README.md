# Director’s Note React prototype

Run these commands from this `app` folder, then open the local URL Vite prints.

```sh
npm ci
npm run dev
```

The React app has its own copy of the original homepage stylesheet, poster artwork,
and masthead animation so it can run independently.

| File or folder | Purpose |
| --- | --- |
| `src/App.jsx` | Homepage, reusable film cards, and film-form filtering |
| `src/index.css` | Styles carried over from the original DN homepage |
| `src/data/films.json` | Six film records with optional gauge and aspect-ratio values |
| `public/films/images/` | Poster artwork referenced by the film records |
| `public/media/DNtrim.lottie` | Animated masthead artwork |

The first three film records use sample format values for layout testing.
`filmGauge` supplies the label and `aspectRatio` sets the image frame's width-to-height ratio.
Films without an aspect ratio use the original archive’s portrait frame.

The Films link opens the homepage archive. Vite serves the dotLottie player and Share Tech Mono font with the app.

Run `npm run lint` to check the source and `npm run build` to generate the production files.
