import { useState } from "react";

export default function MovieCard({
  title,
  rating,
  year,
  genre,
  poster,
  isWatched,
  isLiked,
  onDelete,
  onToggleLiked,
  onToggleWatched,
}) {
  return (
    <div className="movie-card">
      <img className="m-poster" src={poster} alt={title} />
      <div className="info">
        <h2>{title}</h2>
        <p>
          {year} - {genre}
        </p>
        <p>Рейтинг: {rating}</p>

        <button onClick={onToggleLiked} className="btn-Liked">
          {isLiked ? "LIKE" : "DISLIKE"}
        </button>
        <button onClick={() => setWatched(!isWatched)} className="btn-watched">
          {isWatched ? "Смотрел" : "Не смотрел"}
        </button>
      </div>
    </div>
  );
}
