import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import MovieSearch from "./components/MovieSearch";
import Login from "./components/Login";
import Profile from "./components/Profile";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      {/* Navigation bar */}
      <Navbar />

      {/* Application routes */}
      <Routes>

        {/* Home page */}
        <Route path="/" element={<MovieList />} />

        {/* Search page */}
        <Route path="/search" element={<MovieSearch />} />

        {/* Movie details page */}
        <Route path="/movie/:id" element={<MovieDetails />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Protected profile page */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

