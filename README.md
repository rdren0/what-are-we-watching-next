# Cinema Queue — What Are We Watching Next

A shared movie queue. Search TMDB, add a movie, and the highest-priority pick
becomes **Now Showing**; everything else lines up under **Coming Soon**.

Built with React 19 + Vite, Firebase Firestore for storage (changes show up live
for everyone), and TMDB for movie data.

## Setup

1. In the [Firebase console](https://console.firebase.google.com/), create a project,
   then **Build → Firestore Database → Create database** (production mode, any region).
2. **Project settings → Your apps → Add app → Web**, and copy the config values.
3. Get a TMDB API key at <https://www.themoviedb.org/settings/api>.
4. Copy `.env.example` to `.env` and fill in the values.
5. `npm install`
6. Publish the security rules in [`firestore.rules`](firestore.rules): paste them into
   **Firestore → Rules** in the console, or run `npx firebase-tools deploy --only firestore:rules`.

Optional hosting on Firebase: `npm run build && npx firebase-tools deploy --only hosting`.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Dev server on http://localhost:3000  |
| `npm run build`   | Production build into `build/`       |
| `npm run preview` | Serve the production build locally   |
| `npm test`        | Run tests (Vitest)                   |
| `npm run lint`    | Lint (ESLint)                        |

## Layout

```
src/
  App.jsx                  page layout
  components/              PosterFrame, AddMovieForm
  hooks/useMovies.js       live movie list, add / remove
  hooks/useMovieSearch.js  debounced TMDB search
  lib/moviesStore.js       all Firestore reads and writes
  lib/                     Firebase setup, TMDB API, queue ordering
firestore.rules            who can read and write, and what a movie may contain
```
