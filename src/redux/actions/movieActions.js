import {FETCH_MOVIES_REQUEST,FETCH_MOVIES_SUCCESS,FETCH_MOVIES_FAILURE,
  SEARCH_MOVIES_REQUEST,SEARCH_MOVIES_SUCCESS,SEARCH_MOVIES_FAILURE,
  FETCH_MOVIE_DETAILS_REQUEST,FETCH_MOVIE_DETAILS_SUCCESS,
  FETCH_MOVIE_DETAILS_FAILURE,} from "../actionTypes";

import {getPopularMovies,searchMoviesApi,getMovieDetailsApi,
} from "../../api/movies";

// Convert search movie data into app format
const transformSearchResult = (movie) => ({
  id: movie.imdbID,
  title: movie.Title,
  poster: movie.Poster !== "N/A" ? movie.Poster : null,
  year: movie.Year,
  type: movie.Type,
});

// Convert movie details into app format
const transformMovieDetails = (movie) => ({
  id: movie.imdbID,
  title: movie.Title,
  poster: movie.Poster !== "N/A" ? movie.Poster : null,
  overview: movie.Plot !== "N/A" ? movie.Plot : null,

  // Convert genre string into array
  genres: movie.Genre ? movie.Genre.split(", ") : [],

  release_date: movie.Released !== "N/A" ? movie.Released : null,

  // Convert IMDb rating into number
  vote_average:
    movie.imdbRating !== "N/A"
      ? parseFloat(movie.imdbRating)
      : null,

  // Convert runtime into number
  runtime:
    movie.Runtime !== "N/A"
      ? parseInt(movie.Runtime)
      : null,

  // Convert language string into array
  languages: movie.Language
    ? movie.Language.split(", ")
    : [],

  // Create cast array
  cast: movie.Actors
    ? movie.Actors.split(", ").map((actor) => ({
        name: actor,
        character: "Unknown",
        photo: "https://placehold.co/200x300?text=No+Image",
      }))
    : [],

  director: movie.Director !== "N/A" ? movie.Director : null,
  writer: movie.Writer !== "N/A" ? movie.Writer : null,
  rated: movie.Rated !== "N/A" ? movie.Rated : null,
});

// Fetch popular movies
export const fetchPopularMovies = () => {
  return async (dispatch) => {
    // Start loading
    dispatch({ type: FETCH_MOVIES_REQUEST });

    try {
      // Get movies from API
      const response = await getPopularMovies();

      // Convert API response
      const movies = response.data.map(transformSearchResult);

      // Save movies in Redux
      dispatch({
        type: FETCH_MOVIES_SUCCESS,
        payload: movies,
      });
    } catch (error) {
      // Show error if request fails
      dispatch({
        type: FETCH_MOVIES_FAILURE,
        payload:
          error.message === "Network Error"
            ? "Could not reach the movie API. Check your internet connection."
            : error.message || "Failed to fetch movies",
      });
    }
  };
};

// Search movies
export const searchMovies = (query) => {
  return async (dispatch) => {
    // Return empty list if search box is empty
    if (!query || !query.trim()) {
      dispatch({
        type: SEARCH_MOVIES_SUCCESS,
        payload: [],
      });
      return;
    }

    // Start search loading
    dispatch({ type: SEARCH_MOVIES_REQUEST });

    try {
      // Search movies from API
      const response = await searchMoviesApi(query);

      // No movies found
      if (response.data.Response === "False") {
        dispatch({
          type: SEARCH_MOVIES_SUCCESS,
          payload: [],
        });
        return;
      }

      // Convert search results
      const movies = response.data.Search
        ? response.data.Search.map(transformSearchResult)
        : [];

      // Save search results
      dispatch({
        type: SEARCH_MOVIES_SUCCESS,
        payload: movies,
      });
    } catch (error) {
      // Show search error
      dispatch({
        type: SEARCH_MOVIES_FAILURE,
        payload:
          error.message === "Network Error"
            ? "Could not reach the movie API. Check your internet connection."
            : error.message || "Search failed",
      });
    }
  };
};

// Fetch single movie details
export const fetchMovieDetails = (movieId) => {
  return async (dispatch) => {
    // Start loading
    dispatch({ type: FETCH_MOVIE_DETAILS_REQUEST });

    try {
      // Get movie details from API
      const response = await getMovieDetailsApi(movieId);

      // Movie not found
      if (response.data.Response === "False") {
        dispatch({
          type: FETCH_MOVIE_DETAILS_FAILURE,
          payload: "Movie not found.",
        });
        return;
      }

      // Convert response data
      const movie = transformMovieDetails(response.data);

      // Save movie details
      dispatch({
        type: FETCH_MOVIE_DETAILS_SUCCESS,
        payload: movie,
      });
    } catch (error) {
      // Show error if request fails
      dispatch({
        type: FETCH_MOVIE_DETAILS_FAILURE,
        payload:
          error.message === "Network Error"
            ? "Could not reach the movie API. Check your internet connection."
            : error.response?.status === 404
            ? "Movie not found."
            : error.message || "Failed to fetch movie details",
      });
    }
  };
};

