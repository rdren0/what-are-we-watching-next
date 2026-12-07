export default function PosterFrame({ movie, label, size = "small", onRemove }) {
  return (
    <div className={`poster poster--${size}`}>
      <div className="poster__frame">
        <div className="poster__inner">
          {movie.poster_url ? (
            <img className="poster__image" src={movie.poster_url} alt={movie.title} />
          ) : (
            <div className="poster__placeholder">
              <div className="poster__placeholder-icon">🎬</div>
              <p className="poster__placeholder-title">Poster Coming Soon</p>
              <p className="poster__placeholder-hint">Use Movie API</p>
            </div>
          )}

          <span
            className={`poster__priority poster__priority--${movie.priority ?? "none"}`}
            title={movie.priority ? `${movie.priority} priority` : undefined}
          />

          {onRemove && (
            <button
              type="button"
              className="poster__remove"
              onClick={() => onRemove(movie.id)}
              title="Remove movie"
              aria-label={`Remove ${movie.title}`}
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="poster__label">{label}</div>

      <div className="poster__info">
        <h3 className="poster__title">
          {movie.title}
          {movie.release_year && <span className="poster__year"> ({movie.release_year})</span>}
        </h3>
        <div className="poster__details">
          {movie.genre && <div>🎭 {movie.genre}</div>}
          {movie.runtime && <div>⏱️ {movie.runtime}</div>}
          {movie.added_by && <div>👤 {movie.added_by}</div>}
        </div>
      </div>
    </div>
  );
}
