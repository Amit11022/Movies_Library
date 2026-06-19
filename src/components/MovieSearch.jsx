import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchMovies } from "../redux/actions/movieActions";
import MovieCard from "./MovieCard";

// Component for searching movies
const MovieSearch = () => {
  const dispatch = useDispatch();

  // Store search input
  const [query, setQuery] = useState("");

  // Get search data from Redux store
  const { searchResults, searchLoading, searchError } = useSelector(
    (state) => state.movies
  );

  // Search movies after user stops typing for 500ms
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(searchMovies(query));
    }, 500);

    // Clear previous timer
    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return (
    <div className="container py-4">

      {/* Page Heading */}
      <h2 className="mb-4">Search Movies</h2>

      {/* Search Input */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Search for a movie title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Loading Spinner */}
      {searchLoading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Searching...</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {searchError && (
        <div className="alert alert-danger">
          {searchError}
        </div>
      )}

      {/* No Results Message */}
      {!searchLoading &&
        !searchError &&
        query &&
        searchResults.length === 0 && (
          <p className="text-muted">
            No results found for "{query}".
          </p>
        )}

      {/* Display Search Results */}
      <div className="row">
        {searchResults.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

    </div>
  );
};

export default MovieSearch;