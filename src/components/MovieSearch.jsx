import { useState } from "react";
import { searchMovies } from "../ombdApi"; //"../tmdbApi";

function MovieSearch({ onAdd }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResults([]);

    //Поиск
    try {
      const movies = await searchMovies(query);
      setResults(movies);
      if (movies.length === 0) {
        setError("Фильмы не найдены. Попробуйте другой запрос.");
      }
    } catch (err) {
      setError("Ошибка при поиске. Проверьте API ключ.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleAdd(movie) {
    onAdd(movie);
    setResults([]);
    setQuery("");
  }

  return (
    <div className="movie-search">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск фильма по названию..."
          className="search-input"
        />
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? "Поиск..." : "🔍 Найти"}
        </button>
      </form>

      {error && <p className="search-error">⚠️ {error}</p>}

      {results.length > 0 && (
        <ul className="search-results">
          {results.map((movie) => (
            <li key={movie.id} className="search-result-item">
              {movie.poster && (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="search-result-poster"
                />
              )}
              <div className="search-result-info">
                <strong>{movie.title}</strong>
                <span>
                  {movie.year} · ⭐ {movie.rating}
                </span>
                <p className="search-result-overview">
                  {movie.overview?.slice(0, 100)}...
                </p>
              </div>
              <button
                onClick={() => handleAdd(movie)}
                className="search-result-add"
              >
                + Добавить
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MovieSearch;
