import { useCallback, useEffect, useState } from "react";
import * as store from "../lib/moviesStore";
import { sortQueue } from "../lib/queue";

export function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(store.storeConfigured);
  const [error, setError] = useState(store.storeConfigured ? null : "Firebase configuration missing");

  // Live subscription: changes made by anyone show up here without a reload.
  useEffect(() => {
    if (!store.storeConfigured) return;
    return store.subscribeMovies(
      (rows) => {
        setMovies(sortQueue(rows));
        setLoading(false);
      },
      () => {
        setError("Failed to load movies");
        setLoading(false);
      }
    );
  }, []);

  const addMovie = useCallback(async (movie) => {
    try {
      await store.addMovie(movie);
      setError(null);
      return true;
    } catch {
      setError("Failed to add movie");
      return false;
    }
  }, []);

  const removeMovie = useCallback(async (id) => {
    try {
      await store.removeMovie(id);
    } catch {
      setError("Failed to remove movie");
    }
  }, []);

  return { movies, loading, error, addMovie, removeMovie };
}
