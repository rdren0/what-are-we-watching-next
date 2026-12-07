import { useState } from "react";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { getMovieDetails, posterUrl, tmdbEnabled, toMovieFields, yearOf } from "../lib/tmdb";

const EMPTY = {
  title: "",
  genre: "",
  runtime: "",
  addedBy: "",
  priority: "medium",
  posterUrl: "",
  tmdbId: "",
  releaseYear: "",
};

export default function AddMovieForm({ onAdd, onCancel }) {
  const [movie, setMovie] = useState(EMPTY);
  const [query, setQuery] = useState("");
  const [loadingDetails, setLoadingDetails] = useState(false);
  const { results, searching } = useMovieSearch(query);

  const update = (field) => (e) => setMovie({ ...movie, [field]: e.target.value });

  const pick = async (result) => {
    setLoadingDetails(true);
    const details = await getMovieDetails(result.id).catch(() => null);
    setLoadingDetails(false);
    setMovie((current) => ({ ...current, ...toMovieFields(result, details) }));
    setQuery("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!movie.title.trim()) return;
    const added = await onAdd({
      title: movie.title.trim(),
      genre: movie.genre,
      runtime: movie.runtime,
      added_by: movie.addedBy,
      priority: movie.priority,
      poster_url: movie.posterUrl,
      tmdb_id: movie.tmdbId,
      release_year: movie.releaseYear,
    });
    if (added) setMovie(EMPTY);
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <h3 className="add-form__title">Add New Movie</h3>

      <div className="add-form__search">
        <label className="add-form__label" htmlFor="tmdb-search">
          🎬 Search TMDB Database
        </label>
        <div className="add-form__search-box">
          <input
            id="tmdb-search"
            className="input"
            type="search"
            placeholder="Search for movies..."
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {(searching || loadingDetails) && (
            <span className="add-form__status">
              {loadingDetails ? "Getting details..." : "Searching..."}
            </span>
          )}
        </div>

        {results.length > 0 && (
          <ul className="search-results">
            {results.map((result) => (
              <li key={result.id}>
                <button type="button" className="search-result" onClick={() => pick(result)}>
                  {result.poster_path && (
                    <img
                      className="search-result__poster"
                      src={posterUrl(result.poster_path, "w92")}
                      alt=""
                    />
                  )}
                  <span className="search-result__text">
                    <span className="search-result__title">{result.title}</span>
                    <span className="search-result__details">
                      {yearOf(result.release_date)}
                      {result.overview && ` • ${result.overview.slice(0, 100)}...`}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {!tmdbEnabled && (
          <p className="add-form__warning">
            ⚠️ Add REACT_APP_MOVIES_API to your .env file to enable movie search
          </p>
        )}
      </div>

      <div className="add-form__manual">
        <label className="add-form__label add-form__label--muted" htmlFor="movie-title">
          📝 Or Add Manually
        </label>
        <input
          id="movie-title"
          className="input"
          placeholder="Movie Title *"
          required
          value={movie.title}
          onChange={update("title")}
        />
        <input
          className="input input--small"
          placeholder="TMDB Poster URL (auto-filled from search)"
          value={movie.posterUrl}
          onChange={update("posterUrl")}
        />

        <div className="add-form__grid">
          <input className="input" placeholder="Genre" value={movie.genre} onChange={update("genre")} />
          <input
            className="input"
            placeholder="Runtime (e.g., 120 min)"
            value={movie.runtime}
            onChange={update("runtime")}
          />
          <input
            className="input"
            placeholder="Suggested by"
            value={movie.addedBy}
            onChange={update("addedBy")}
          />
          <select className="input" value={movie.priority} onChange={update("priority")}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        <div className="add-form__buttons">
          <button type="submit" className="button button--primary">
            Add Movie
          </button>
          <button type="button" className="button button--secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
