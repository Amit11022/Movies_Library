import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/actions/authActions";

// Navbar component
const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get authentication data from Redux
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // Logout user and redirect to login page
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">

        {/* Website Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          🎬 MovieLib
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          {/* Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Popular
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/search">
                Search
              </NavLink>
            </li>

            {/* Show Profile only after login */}
            {isAuthenticated && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/profile">
                  Profile
                </NavLink>
              </li>
            )}

          </ul>

          {/* Login/Logout Section */}
          <ul className="navbar-nav">

            {isAuthenticated ? (
              <>
                {/* Display Username */}
                <li className="nav-item d-flex align-items-center text-light me-3">
                  Hi, {user?.username}
                </li>

                {/* Logout Button */}
                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm"
                    onClick={handleLogout}>Sign Out</button>
                </li>
              </>
            ) : (
              // Login Button
              <li className="nav-item">
                <NavLink className="btn btn-primary btn-sm" to="/login">
                  Sign In
                </NavLink>
              </li>
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;