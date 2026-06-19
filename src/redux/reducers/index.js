import { combineReducers } from "redux";
import movieReducer from "./movieReducer";
import authReducer from "./authReducer";

// Combine all reducers into one root reducer
const rootReducer = combineReducers({
  // Movie-related state
  movies: movieReducer,

  // Authentication-related state
  auth: authReducer,
});

// Export root reducer
export default rootReducer;

