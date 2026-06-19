import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieDetails } from "../redux/actions/movieActions";
import { addToWatchlist, addToFavorites } from "../redux/actions/authActions";

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { movieDetails, detailsLoading, detailsError } = useSelector((state) => state.movies);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [dispatch, id]);

  if (detailsLoading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (detailsError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{detailsError}</div>
      </div>
    );
  }

  if (!movieDetails) return null;

  const {
    title,
    poster,
    overview,
    genres,
    release_date,
    vote_average,
    runtime,
    languages,
    cast,
    director,
    writer,
    rated,
  } = movieDetails;

  const posterUrl = poster || "https://placehold.co/500x750?text=No+Image+Available";

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-4 mb-4">
          <img src={posterUrl} alt={title} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-8">
          <h1>{title}</h1>
          <p className="text-muted">
            {release_date} • {runtime ? `${runtime} min` : "N/A"} • {rated || "N/A"}
          </p>

          <span className="badge bg-warning text-dark fs-6 mb-3">
            ⭐ {vote_average ? vote_average.toFixed(1) : "N/A"} / 10
          </span>

          <div className="mb-3">
            {genres?.map((g) => (
              <span key={g} className="badge bg-secondary me-2">
                {g}
              </span>
            ))}
          </div>

          <p className="mb-2">
            <strong>Languages:</strong> {languages?.join(", ") || "N/A"}
          </p>

          {director && (
            <p className="mb-2">
              <strong>Director:</strong> {director}
            </p>
          )}

          {writer && (
            <p className="mb-3">
              <strong>Writer:</strong> {writer}
            </p>
          )}

          <h5 className="mt-4">Synopsis</h5>
          <p>{overview || "No description available."}</p>

          {isAuthenticated && (
            <div className="d-flex gap-2 mt-3">
              <button
                className="btn btn-primary"
                onClick={() => dispatch(addToWatchlist(movieDetails))}
              >
                + Watchlist
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={() => dispatch(addToFavorites(movieDetails))}
              >
                ♥ Favorite
              </button>
            </div>
          )}

          <h5 className="mt-4">Cast</h5>
          <div className="row">
            {cast && cast.length > 0 ? (
              cast.slice(0, 6).map((actor, idx) => (
                <div key={idx} className="col-md-4 mb-3">
                  <img
                    src={actor.photo}
                    alt={actor.name}
                    className="img-fluid rounded mb-2"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <p className="small mb-0">
                    <strong>{actor.name}</strong>
                  </p>
                  <p className="small text-muted">{actor.character}</p>
                </div>
              ))
            ) : (
              <p className="text-muted">No cast information available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
