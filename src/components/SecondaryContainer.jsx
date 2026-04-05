import MovieList from "./MovieList";
import { useSelector } from "react-redux";
const SecondaryContainer=()=>
{
    const movies=useSelector(store=>store.movies);
    console.log(movies);
    console.log(movies);
    return( <div className="-mt-52 relative z-20">
        <div className="bg-black">
        <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies}/>
        <MovieList title={"Popular"} movies={movies.popularMovies}/>
        
        </div>
    </div>)
};
export default SecondaryContainer;