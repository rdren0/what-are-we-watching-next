import { useEffect, useState } from "react";
import { searchMovies, tmdbEnabled } from "../lib/tmdb";

const MIN_LENGTH = 3;
const DELAY_MS = 350;

/** Searches TMDB once typing pauses, and drops responses for stale queries. */
export function useMovieSearch(query) {
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const text = query.trim();
  const active = tmdbEnabled && text.length >= MIN_LENGTH;

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        setResults(await searchMovies(text, controller.signal));
      } catch (error) {
        if (error.name !== "AbortError") setResults([]);
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, DELAY_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text, active]);

  return { results: active ? results : [], searching: active && searching };
}
