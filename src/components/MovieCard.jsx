import React from "react";
import { Link } from "react-router-dom";

// Component to display a single movie card
const MovieCard = ({ movie }) => {

  // Poster image or default placeholder
  const posterUrl =
    movie.poster || "https://placehold.co/500x750?text=No+Image+Available";

  // Movie release year
  const year = movie.year || movie.release_date?.slice(0, 4) || "N/A";

  // Movie rating
  const rating = movie.vote_average || "N/A";

  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      {/* Link to movie details page */}
      <Link to={`/movie/${movie.id}`} className="text-decoration-none text-dark">
        <div className="card h-100 shadow-sm movie-card">

          {/* Movie poster */}
          <img src={posterUrl} className="card-img-top" alt={movie.title}
            style={{ height: "350px", objectFit: "cover" }}/>

          <div className="card-body">
            {/* Movie title */}
            <h6 className="card-title mb-1">{movie.title}</h6>

            {/* Release year */}
            <p className="card-text text-muted small mb-1">{year}</p>

            {/* Display movie rating */}
            <span className="badge bg-warning text-dark">
              ⭐ {typeof rating === "number" ? rating.toFixed(1) : rating}
            </span>
          </div>

        </div>
      </Link>
    </div>
  );
};

export default MovieCard;