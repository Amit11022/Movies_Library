# Movie Library App

A React + Redux movie library app, now backed by a local **db.json** mock server (via `json-server`) instead of a live third-party API — no API key needed, works fully offline.

## Features
- Browse popular movies (sorted by popularity)
- Live search-as-you-type movie search (matches title/overview via json-server's `?q=`)
- Detailed movie page: poster, title, languages, description, rating, genres, cast, release date
- Simple username-based sign-in ("authentication"), with per-user watchlist & favorites saved to localStorage
- Protected `/profile` route via `PrivateRoute`
- Loading spinners and error alerts throughout (including a clear message if the local server isn't running)
- Bootstrap 5 styling, responsive Navbar

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional — defaults to localhost:5000)
   - Copy `.env.example` to `.env` if you want to change the API URL/port

3. **Run the app + mock server together**
   ```bash
   npm run dev
   ```
   This starts:
   - `json-server` serving `db.json` at http://localhost:5000
   - the React app at http://localhost:3000

   Or run them separately in two terminals:
   ```bash
   npm run server   # http://localhost:5000/movies
   npm start        # http://localhost:3000
   ```

## Data source: db.json
All movie data now lives in `db.json` at the project root — an array of movie objects under the `movies` key. Edit this file directly to add, remove, or change movies; `json-server` picks up changes automatically (`--watch`).

Each movie object looks like:
```json
{
  "id": 1,
  "title": "Galactic Drift",
  "poster": "https://...",
  "overview": "...",
  "genres": ["Sci-Fi", "Adventure"],
  "release_date": "2023-05-12",
  "vote_average": 7.8,
  "runtime": 128,
  "popularity": 92,
  "languages": ["English", "French"],
  "cast": [{ "name": "...", "character": "...", "photo": "https://..." }]
}
```

### Available endpoints (via json-server)
- `GET /movies` — all movies
- `GET /movies?_sort=popularity&_order=desc` — popular movies
- `GET /movies?q=<text>` — full-text search
- `GET /movies/:id` — single movie details

## Project Structure
```
db.json                 # mock movie database
src/
  api/
    movies.js            # Axios instance + calls to local json-server
  components/
    Navbar.jsx
    MovieList.jsx        # Popular movies, connected to Redux
    MovieSearch.jsx       # Search with debounce
    MovieDetails.jsx       # Full movie details + cast
    MovieCard.jsx          # Shared card UI
    Login.jsx              # Simple auth form
    Profile.jsx             # Watchlist & favorites
    PrivateRoute.jsx         # Route guard
  redux/
    actionTypes.js
    store.js
    actions/
      movieActions.js     # fetchPopularMovies, searchMovies, fetchMovieDetails (thunks)
      authActions.js        # login, logout, watchlist/favorites
    reducers/
      movieReducer.js
      authReducer.js
      index.js              # combineReducers
  App.jsx
  index.jsx
```

## Notes
- Authentication is a simple client-side mock (no backend/password) — good enough for demonstrating Redux-driven personalization (watchlist/favorites) and protected routes.
- If you see "Could not reach the movie server", it means `json-server` isn't running — start it with `npm run server` (or use `npm run dev` to run both at once).
