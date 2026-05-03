import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import Storage from "./components/Storage";
import MovieSearch from "./components/MovieSearch";

const initMovies = [
  {
    id: 1,
    title: "Интерстеллар",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    poster: "https://ir.ozone.ru/s3/multimedia-p/6173994253.jpg",
    isWatched: false,
    isLiked: false,
  },
  {
    id: 2,
    title: "Дюна",
    year: 2021,
    genre: "Sci-Fi",
    rating: 8.0,
    poster: "https://image.tmdb.org/t/p/w300/lr3cYNDlJcpT1EWzFH42aSIvkab.jpg",
    isWatched: false,
    isLiked: false,
  },
  {
    id: 3,
    title: "Оппенгеймер",
    year: 2023,
    genre: "Драма",
    rating: 8.9,
    poster: "https://image.tmdb.org/t/p/w300/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    isWatched: false,
    isLiked: false,
  },
  {
    id: 4,
    title: "Барби",
    year: 2023,
    genre: "Комедия",
    rating: 6.9,
    poster:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/4486362/035526ab-de61-442c-9a05-a679df0b02d0/180",
    isWatched: false,
    isLiked: false,
  },
];

const STORAGE_KEY = "movie-tracker";

function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.length > 0 ? parsed : initMovies;
      } catch {
        return initMovies;
      }
    }
    return initMovies;
  });
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Все");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  function handleAdd(newMovie) {
    setMovies([{ ...newMovie, isWatched: false, isLiked: false }, ...movies]);
  }
  function handleToggle(id, field) {
    setMovies(
      movies.map((m) => (m.id == id ? { ...m, [field]: !m[field] } : m))
    );
  }
  function handleDelete(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  const allGenres = ["Все", ...new Set(movies.map((m) => m.genre))];

  const filteredMovies = movies
    .filter((m) => genre === "Все" || m.genre === genre)
    .filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <Header />
      <MovieSearch onAdd={handleAdd} />
      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="Поиск фильмов..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="genre-select"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          {allGenres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>
      <Storage>
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            {...movie}
            onDelete={() => handleDelete(movie.id)}
            onToggleLiked={() => handleToggle(movie.id, "isLiked")}
            onToggleWatched={() => handleToggle(movie.id, "isWatched")}
          />
        ))}
      </Storage>
    </>
  );
}

export default App;
