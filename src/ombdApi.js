const API_KEY = import.meta.env.VITE_OMBD_API_KEY;
const BASE_URL = "https://www.omdbapi.com";

async function getDetails(imdbID) {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${imdbID}`);
  const data = await res.json();
  return data;
}

export async function searchMovies(query) {
  if (!query.trim()) return [];

  const res = await fetch(
    `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`
  );
  if (!res.ok) throw new Error(`Ошибка сети: ${res.status}`);

  const data = await res.json();
  if (data.Response === "False") return [];

  // Запускаем запрос деталей для каждого фильма ПАРАЛЛЕЛЬНО
  const detailed = await Promise.all(
    data.Search.map((movie) => getDetails(movie.imdbID))
  );

  return detailed.map((movie) => ({
    id: movie.imdbID,
    title: movie.Title,
    year: Number(movie.Year) || 0,
    genre: movie.Genre?.split(",")[0]?.trim() || "Неизвестно",
    rating: parseFloat(movie.imdbRating) || 0,
    poster:
      movie.Poster !== "N/A"
        ? movie.Poster
        : `https://via.placeholder.com/300x420?text=${encodeURIComponent(
            movie.Title
          )}`,
    overview: movie.Plot !== "N/A" ? movie.Plot : "",
  }));
}
