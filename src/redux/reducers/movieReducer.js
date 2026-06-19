import {
  FETCH_MOVIES_REQUEST,
  FETCH_MOVIES_SUCCESS,
  FETCH_MOVIES_FAILURE,
  SEARCH_MOVIES_REQUEST,
  SEARCH_MOVIES_SUCCESS,
  SEARCH_MOVIES_FAILURE,
  FETCH_MOVIE_DETAILS_REQUEST,
  FETCH_MOVIE_DETAILS_SUCCESS,
  FETCH_MOVIE_DETAILS_FAILURE,
} from "../actionTypes";

const initialState = {
  popularMovies: [],
  searchResults: [],
  movieDetails: null,
  loading: false,
  searchLoading: false,
  detailsLoading: false,
  error: null,
  searchError: null,
  detailsError: null,
};

const movieReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_MOVIES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_MOVIES_SUCCESS:
      return { ...state, loading: false, popularMovies: action.payload };
    case FETCH_MOVIES_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case SEARCH_MOVIES_REQUEST:
      return { ...state, searchLoading: true, searchError: null };
    case SEARCH_MOVIES_SUCCESS:
      return { ...state, searchLoading: false, searchResults: action.payload };
    case SEARCH_MOVIES_FAILURE:
      return { ...state, searchLoading: false, searchError: action.payload };

    case FETCH_MOVIE_DETAILS_REQUEST:
      return { ...state, detailsLoading: true, detailsError: null, movieDetails: null };
    case FETCH_MOVIE_DETAILS_SUCCESS:
      return { ...state, detailsLoading: false, movieDetails: action.payload };
    case FETCH_MOVIE_DETAILS_FAILURE:
      return { ...state, detailsLoading: false, detailsError: action.payload };

    default:
      return state;
  }
};

export default movieReducer;
