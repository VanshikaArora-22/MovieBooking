function MovieDetails() {

    return (

        <div className="movie-details">

            <div className="movie-poster">
                <img
                    src="https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg"
                    alt="Avengers Endgame"
                />
            </div>

            <div className="movie-info">

                <h1>Avengers: Endgame</h1>

                <p className="genre">
                    Action | Adventure | Sci-Fi
                </p>

                <p>⭐ 8.4/10 IMDb</p>

                <p>Duration: 3 Hours 1 Minute</p>

                <p>Language: English</p>

                <div className="cinema-info">
                    <h3>PVR Cinemas</h3>
                    <p>📍 Chandigarh</p>
                    <p>🕒 Show Time: 7:30 PM</p>
                </div>

            </div>

        </div>

    );

}

export default MovieDetails;