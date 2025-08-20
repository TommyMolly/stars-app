import React from "react";
import moviesData from "./data/movies.json";
import { MovieCard } from "./components/MovieCard";
import "./App.css";
import type { Movie } from "./types/Movie";

const App: React.FC = () => {
  const movies: Movie[] = moviesData;

  return (
    <div className="app">
      <h1>Фильмы</h1>
      <div className="movies-list">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default App;
