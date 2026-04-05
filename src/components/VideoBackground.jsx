import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useDispatch, useSelector } from "react-redux";
import { useMovieTrailer } from "../hooks/useMovieTrailer";
const VideoBackground=(props)=>
{        
    const trailerVideo=useSelector(store=>store.movies?.trailerVideo);
  useMovieTrailer(props.movie_id);
      
   
return (
  <div className="w-screen aspect-video">
    <iframe
      className="w-screen aspect-video"
      src={
         "https://www.youtube.com/embed/" +
  trailerVideo?.key +
  "?autoplay=1&mute=1&controls=0&modestbranding=1&showinfo=0&rel=0&loop=1&playlist=" +
  trailerVideo?.key
      }
      title="YouTube video player"
      frameBorder="0"
      allow="autoplay; encrypted-media"
    ></iframe>
  </div>
);   
   
}
export default VideoBackground;