import { useState } from "react";
function MovieForm({onAddMovie}){
    const[movieName,setMovieName]=useState("");
    const[movieGenre,setMovieGenre]=useState("");
    function handleSubmit(){
            if(movieName===""|| movieGenre===""){
                return;
            }
    onAddMovie({ movieName, movieGenre });
    setMovieName("");
    setMovieGenre("");
    }
    return(
        <div className="movie-form">
            <h1>Add a Movie</h1>
            <input
                type="text"
                placeholder="Enter a Movie Name"
                value={movieName}
                onChange={(e) => setMovieName(e.target.value)}
            />
            <input
                type="text"
                placeholder="Enter a Movie Genre"
                value={movieGenre}
                onChange={(e) => setMovieGenre(e.target.value)}
            />
            <button onClick={handleSubmit}>Add Movie</button>
        </div>
    );
}
export default MovieForm;