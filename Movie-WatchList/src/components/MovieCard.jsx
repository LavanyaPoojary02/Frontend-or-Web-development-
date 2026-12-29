function MovieCard({movie,onToggleWatched,onDelete}){
let status;
if (movie.watched === true) {
    status = "Watched";
} else {
    status = "To Watch";
}
    return(
        <div>
            <h3>Movie Name {movie.movieName}</h3>
            <p> Movie Genre {movie.movieGenre}</p>
            <p>Movie Watched Status {status}</p>
            <button onClick={onToggleWatched}>
                {movie.watched ? "Mark as To Watch" : "Mark as Watched"}</button>
            <button onClick={onDelete}>Delete</button>
        </div>
    );
}
export default MovieCard;