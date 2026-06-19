import {LOGIN,LOGOUT,ADD_TO_WATCHLIST,REMOVE_FROM_WATCHLIST,
  ADD_TO_FAVORITES,REMOVE_FROM_FAVORITES,} from "../actionTypes";

// Login user
export const login = (username) => {
  return (dispatch) => {

    // Create new user object
    const user = { username, watchlist: [], favorites: [] };

    // Check if user already exists in localStorage
    const existing = localStorage.getItem(`movieAppUser_${username}`);

    // Load existing user or use new user
    const userData = existing ? JSON.parse(existing) : user;

    // Save current user
    localStorage.setItem("movieAppCurrentUser", username);

    // Save user data
    localStorage.setItem(
      `movieAppUser_${username}`,
      JSON.stringify(userData)
    );

    // Dispatch login action
    dispatch({ type: LOGIN, payload: userData });
  };
};

// Logout user
export const logout = () => {
  return (dispatch) => {

    // Remove current user from localStorage
    localStorage.removeItem("movieAppCurrentUser");

    // Dispatch logout action
    dispatch({ type: LOGOUT });
  };
};

// Add movie to watchlist
export const addToWatchlist = (movie) => ({
  type: ADD_TO_WATCHLIST,
  payload: movie,
});

// Remove movie from watchlist
export const removeFromWatchlist = (movieId) => ({
  type: REMOVE_FROM_WATCHLIST,
  payload: movieId,
});

// Add movie to favorites
export const addToFavorites = (movie) => ({
  type: ADD_TO_FAVORITES,
  payload: movie,
});

// Remove movie from favorites
export const removeFromFavorites = (movieId) => ({
  type: REMOVE_FROM_FAVORITES,
  payload: movieId,
});