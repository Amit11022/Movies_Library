import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromWatchlist,
  removeFromFavorites,
} from "../redux/actions/authActions";
import MovieCard from "./MovieCard";

// Profile component
const Profile = () => {
  const dispatch = useDispatch();

  // Get logged-in user data from Redux
  const { user } = useSelector((state) => state.auth);

  // Don't render if no user is logged in
  if (!user) return null;

  return (
    <div className="container py-4">

      {/* Welcome Message */}
      <h2 className="mb-4">Welcome, {user.username}</h2>

      {/* Watchlist Section */}
      <h4 className="mt-4">Your Watchlist</h4>

      {user.watchlist.length === 0 ? (
        <p className="text-muted">No movies in your watchlist yet.</p>
      ) : (
        <div className="row">
          {user.watchlist.map((movie) => (
            <div key={movie.id} className="position-relative">

              {/* Display Watchlist Movie */}
              <MovieCard movie={movie} />

              {/* Remove from Watchlist */}
              <button
                className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                onClick={() => dispatch(removeFromWatchlist(movie.id))}>
                ✕
              </button>

            </div>
          ))}
        </div>
      )}

      {/* Favorites Section */}
      <h4 className="mt-5">Your Favorites</h4>

      {user.favorites.length === 0 ? (
        <p className="text-muted">No favorite movies yet.</p>
      ) : (
        <div className="row">
          {user.favorites.map((movie) => (
            <div key={movie.id} className="position-relative">

              {/* Display Favorite Movie */}
              <MovieCard movie={movie} />

              {/* Remove from Favorites */}
              <button
                className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                onClick={() => dispatch(removeFromFavorites(movie.id))}>
                ✕
              </button>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Profile;