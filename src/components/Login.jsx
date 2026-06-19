import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { login } from "../redux/actions/authActions";

const Login = () => {
  // State to store username entered by user
  const [username, setUsername] = useState("");

  // Redux dispatch function
  const dispatch = useDispatch();

  // Hook for page navigation
  const navigate = useNavigate();

  // Get current page location
  const location = useLocation();

  // Get authentication status from Redux store
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Redirect user to previous page after successful login
  const from = location.state?.from?.pathname || "/";

  // If user is already logged in, redirect to previous page
  if (isAuthenticated) {
    navigate(from, { replace: true });
  }

  // Handle login form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Don't allow empty username
    if (!username.trim()) return;

    // Dispatch login action with username
    dispatch(login(username.trim()));

    // Navigate to previous page
    navigate(from, { replace: true });
  };

  return (
    // Main container
    <div className="container py-5" style={{ maxWidth: "420px" }}>
      
      {/* Login Heading */}
      <h2 className="mb-4 text-center">Sign In</h2>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

        {/* Username Input */}
        <div className="mb-3">
          <label className="form-label">Username</label>

          <input type="text" className="form-control" value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter any username" required/>
        </div>

        {/* Login Button */}
        <button type="submit" className="btn btn-primary w-100">
          Sign In
        </button>

        {/* Information for demo login */}
        <p className="text-muted small mt-3 mb-0">
          This is a demo authentication — no password required.
          Your preferences (watchlist &amp; favorites) are saved
          locally per username.
        </p>

      </form>
    </div>
  );
};

export default Login;