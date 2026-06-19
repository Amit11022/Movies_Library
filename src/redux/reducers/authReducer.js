import {LOGIN,LOGOUT,ADD_TO_WATCHLIST,REMOVE_FROM_WATCHLIST,
  ADD_TO_FAVORITES,REMOVE_FROM_FAVORITES,} from "../actionTypes";

// Save updated user data to localStorage
const persistUser = (user) => {
  if (user) {
    localStorage.setItem(
      `movieAppUser_${user.username}`,
      JSON.stringify(user)
    );
  }
};

// Get logged-in user from localStorage
const getInitialUser = () => {
  const currentUsername = localStorage.getItem("movieAppCurrentUser");

  if (!currentUsername) return null;

  const stored = localStorage.getItem(
    `movieAppUser_${currentUsername}`
  );

  return stored ? JSON.parse(stored) : null;
};

// Initial Redux state
const initialState = {
  user: getInitialUser(),
  isAuthenticated: !!getInitialUser(),
};

// Auth reducer
const authReducer = (state = initialState, action) => {
  switch (action.type) {

    // Login user
    case LOGIN:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };

    // Logout user
    case LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
      };

    // Add movie to watchlist
    case ADD_TO_WATCHLIST: {
      if (!state.user) return state;

      // Check if movie already exists
      const exists = state.user.watchlist.some(
        (m) => m.id === action.payload.id
      );

      const watchlist = exists
        ? state.user.watchlist
        : [...state.user.watchlist, action.payload];

      const user = {
        ...state.user,
        watchlist,
      };

      // Save updated user
      persistUser(user);

      return {
        ...state,
        user,
      };
    }

    // Remove movie from watchlist
    case REMOVE_FROM_WATCHLIST: {
      if (!state.user) return state;

      const watchlist = state.user.watchlist.filter(
        (m) => m.id !== action.payload
      );

      const user = {
        ...state.user,
        watchlist,
      };

      // Save updated user
      persistUser(user);

      return {
        ...state,
        user,
      };
    }

    // Add movie to favorites
    case ADD_TO_FAVORITES: {
      if (!state.user) return state;

      // Check if movie already exists
      const exists = state.user.favorites.some(
        (m) => m.id === action.payload.id
      );

      const favorites = exists
        ? state.user.favorites
        : [...state.user.favorites, action.payload];

      const user = {
        ...state.user,
        favorites,
      };

      // Save updated user
      persistUser(user);

      return {
        ...state,
        user,
      };
    }

    // Remove movie from favorites
    case REMOVE_FROM_FAVORITES: {
      if (!state.user) return state;

      const favorites = state.user.favorites.filter(
        (m) => m.id !== action.payload
      );

      const user = {
        ...state.user,
        favorites,
      };

      // Save updated user
      persistUser(user);

      return {
        ...state,
        user,
      };
    }

    // Default state
    default:
      return state;
  }
};

export default authReducer;

