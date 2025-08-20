import React from "react";
import { Stars } from "./Stars";
import type { Movie } from "../types/Movie";

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <div className="movie-card">
      <h2>{movie.title}</h2>
      <p>{movie.genre}</p>
      <Stars count={movie.rating} />
    </div>
  );
};
