import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPopularMovies } from "../redux/actions/movieActions";
import MovieCard from "./MovieCard";

// Component to display popular movies
const MovieList = () => {
  const dispatch = useDispatch();

  // Get movie data from Redux store
  const { popularMovies, loading, error } = useSelector((state) => state.movies);

  // Fetch popular movies when component loads
  useEffect(() => {
    dispatch(fetchPopularMovies());
  }, [dispatch]);

  return (
    <div className="container py-4">

      {/* Page Heading */}
      <h2 className="mb-4">Popular Movies</h2>

      {/* Loading Spinner */}
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Display Movie Cards */}
      {!loading && !error && (
        <div className="row">
          {popularMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

    </div>
  );
};

export default MovieList;