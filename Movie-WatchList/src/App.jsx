
import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import "./App.css";

function App() {
    const [movies, setMovies] = useState([]);

    function handleAddMovie(newMovie) {
        setMovies([...movies, { ...newMovie, watched: false }]);
    }

    function handleToggleWatched(index) {
        setMovies(
            movies.map((movie, i) =>
                i === index
                    ? { ...movie, watched: !movie.watched }
                    : movie
            )
        );
    }

    function handleDeleteMovie(index) {
        setMovies(movies.filter((movie, i) => i !== index));
    }

    return (
        <div className="app-container">
            <h1>Movie Watchlist</h1>

            <MovieForm onAddMovie={handleAddMovie} />

            <MovieList
                movies={movies}
                onToggleWatched={handleToggleWatched}
                onDelete={handleDeleteMovie}
            />
        </div>
    );
}

export default App;
