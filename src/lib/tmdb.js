const API_KEY = import.meta.env.REACT_APP_MOVIES_API ?? import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const tmdbEnabled = Boolean(API_KEY);

export const posterUrl = (path, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : "";

export const yearOf = (date) => (date ? String(new Date(date).getFullYear()) : "");

async function get(path, params = {}, signal) {
  const query = new URLSearchParams({ api_key: API_KEY, ...params });
  const response = await fetch(`${BASE_URL}${path}?${query}`, { signal });
  if (!response.ok) throw new Error(`TMDB request failed (${response.status})`);
  return response.json();
}

export async function searchMovies(text, signal) {
  const data = await get("/search/movie", { query: text }, signal);
  return data.results?.slice(0, 5) ?? [];
}

export const getMovieDetails = (id) => get(`/movie/${id}`);

/** Turns a TMDB search result plus its details into the fields the add form holds. */
export function toMovieFields(result, details) {
  return {
    title: result.title,
    genre: details?.genres?.map((g) => g.name).join(", ") ?? "",
    runtime: details?.runtime ? `${details.runtime} min` : "",
    posterUrl: posterUrl(result.poster_path),
    tmdbId: String(result.id),
    releaseYear: yearOf(result.release_date),
  };
}
