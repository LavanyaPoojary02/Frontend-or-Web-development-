import MovieCard from "./MovieCard";
function MovieList({movies,onToggleWatched, onDelete}){
    return(
        <div>
            <h1>My Movie Wishlist</h1>
            <p>Total number of movies {movies.length}</p>
            {movies.map((movie, index) => (
               <MovieCard
                 key={index}
                 movie={movie}
                 onToggleWatched={()=>onToggleWatched(index)}
                 onDelete={()=>onDelete(index)}
             />
    ))}
        </div>

    );
}
export default MovieList;