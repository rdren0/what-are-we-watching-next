import { addDoc, collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";

export const storeConfigured = Boolean(db);

const movies = () => collection(db, "movies");

/** Calls onChange with every movie now and again whenever anyone changes the list. */
export function subscribeMovies(onChange, onError) {
  return onSnapshot(
    movies(),
    (snapshot) => onChange(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}

export function addMovie(movie) {
  return addDoc(movies(), { ...movie, created_at: new Date().toISOString() });
}

export function removeMovie(id) {
  return deleteDoc(doc(db, "movies", id));
}
