/**
 * Movie API Service
 * This file handles all API calls to the OMDb (Open Movie Database) API.
 * It provides functions to fetch popular movies, search for movies, and get detailed movie information.
 */

import axios from "axios";

// ============================================
// API CONFIGURATION
// ============================================

// Base URL for OMDb API (from environment variables or default)
const OMDB_BASE_URL = process.env.REACT_APP_OMDB_BASE_URL || "https://www.omdbapi.com";

// API Key for OMDb API (loaded from .env.local file)
const OMDB_API_KEY = process.env.REACT_APP_OMDB_API_KEY;

// Create an axios instance with the base URL
// This instance will be used for all API requests
const api = axios.create({
  baseURL: OMDB_BASE_URL,
});

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetch a list of popular movies
 * 
 * Fetches the top result for each movie title from a predefined list of popular movies.
 * The API makes multiple parallel requests to OMDb and combines the results.
 * 
 * @returns {Promise} Object with data property containing array of movie objects
 * @throws {Error} Throws error if API request fails
 */
export const getPopularMovies = async () => {
  try {
    // List of well-known popular movie titles to fetch
    const popularTitles = [
      "Inception", "The Dark Knight", "Interstellar", "The Matrix",
      "Pulp Fiction", "Forrest Gump", "The Godfather", "Titanic",
      "Avatar", "The Avengers", "Gladiator", "Parasite"
    ];
    
    // Create an API request for each movie title
    // Use params to pass search query (s), API key, and filter for movies only
    const requests = popularTitles.map(title =>
      api.get("/", { params: { s: title, apikey: OMDB_API_KEY, type: "movie" } })
    );
    
    // Wait for all requests to complete in parallel using Promise.all()
    const responses = await Promise.all(requests);
    const movies = [];
    
    // Extract the top search result from each response
    responses.forEach((response, idx) => {
      if (response.data.Search) {
        // Take only the first (top) result from each search
        movies.push(...response.data.Search.slice(0, 1));
      }
    });
    
    // Return data in consistent format { data: [...] }
    return { data: movies };
  } catch (error) {
    // If API call fails, throw the error to be handled by Redux actions
    throw error;
  }
};

/**
 * Search for movies by query string
 * 
 * Searches OMDb database for movies matching the given query.
 * Returns an empty array if query is empty or whitespace.
 * 
 * @param {string} query - The movie title or keyword to search for
 * @returns {Promise} Object with data property containing array of search results
 */
export const searchMoviesApi = (query) => {
  // Return empty results if query is empty or only whitespace
  if (!query || !query.trim()) {
    return Promise.resolve({ data: [] });
  }
  
  // Make API request with search query
  // s = search parameter (movie title)
  // apikey = OMDb API key for authentication
  // type = filter results to only movies (not TV shows)
  return api.get("/", { params: { s: query, apikey: OMDB_API_KEY, type: "movie" } });
};

/**
 * Fetch detailed information about a specific movie
 * 
 * Retrieves complete movie details including plot, cast, ratings, runtime, etc.
 * Uses IMDb ID (movieId) to fetch the exact movie.
 * 
 * @param {string} movieId - The IMDb ID of the movie (e.g., "tt1375666" for Inception)
 * @returns {Promise} Object with data property containing detailed movie object
 */
export const getMovieDetailsApi = (movieId) =>
  // Make API request with movie IMDb ID
  // i = IMDb ID parameter (identifies specific movie)
  // apikey = OMDb API key for authentication
  // plot = "full" returns the complete plot description (not just short summary)
  api.get("/", { params: { i: movieId, apikey: OMDB_API_KEY, plot: "full" } });

// Export the configured axios instance for use in other parts of the app
export default api;
