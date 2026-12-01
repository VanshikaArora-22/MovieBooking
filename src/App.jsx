
import React from "react";
import "./App.css";

import MovieDetails from "./MovieDetails";
import SeatSelection from "./SeatSelection";

function App() {
    return (
        <div className="app">

            {/* Navigation Bar */}
            <nav className="navbar">

                <h1 className="logo">
                    Movie<span>Book</span>
                </h1>

                <div className="nav-links">
                    <a href="#">Home</a>
                    <a href="#">Movies</a>
                    <a href="#">Bookings</a>
                </div>

                <button className="login-btn">
                    Login
                </button>

            </nav>

            {/* Movie Information */}
            <MovieDetails />

            {/* Seat Selection and Booking */}
            <SeatSelection />

        </div>
    );
}

export default App;
