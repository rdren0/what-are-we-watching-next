import { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";
import PosterFrame from "./components/PosterFrame";
import { useMovies } from "./hooks/useMovies";

export default function App() {
  const { movies, loading, error, addMovie, removeMovie } = useMovies();
  const [showAddForm, setShowAddForm] = useState(false);

  const [nextMovie, ...upcomingMovies] = movies;

  const handleAdd = async (movie) => {
    const added = await addMovie(movie);
    if (added) setShowAddForm(false);
    return added;
  };

  return (
    <div className="app">
      <div className="app__content">
        <header className="header">
          <h1 className="header__title">CINEMA QUEUE</h1>
          <div className="header__subtitle">WHAT ARE WE WATCHING NEXT</div>
          <p className="header__url">
            Visit: <code>whatarewewatchingnext</code>
          </p>
          {loading && <p className="header__loading">Loading movies...</p>}
          {error && <p className="header__error">⚠️ {error}</p>}
        </header>

        {nextMovie && (
          <section className="now-showing">
            <PosterFrame movie={nextMovie} label="NOW SHOWING" size="large" onRemove={removeMovie} />
          </section>
        )}

        <div className="add-toggle">
          <button type="button" className="button button--add" onClick={() => setShowAddForm(!showAddForm)}>
            <span aria-hidden="true">➕</span> Add Movie
          </button>
        </div>

        {showAddForm && <AddMovieForm onAdd={handleAdd} onCancel={() => setShowAddForm(false)} />}

        {upcomingMovies.length > 0 && (
          <section>
            <h2 className="section-title">COMING SOON</h2>
            <div className="movie-grid">
              {upcomingMovies.map((movie) => (
                <PosterFrame key={movie.id} movie={movie} label="COMING SOON" onRemove={removeMovie} />
              ))}
            </div>
          </section>
        )}

        {!loading && movies.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">🎬</div>
            <p className="empty-state__title">No Movies Scheduled</p>
            <p>Add some movies to your cinema queue!</p>
          </div>
        )}
      </div>
    </div>
  );
}
