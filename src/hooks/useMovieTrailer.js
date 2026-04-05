import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useEffect } from "react";
export const useMovieTrailer=(movie_id)=>
{
    const dispatch=useDispatch();
    const getMovieVideos=async()=>
    {  
        const video_api="https://api.themoviedb.org/3/movie/"+movie_id+"/videos";
       const data=await fetch(video_api,API_OPTIONS);
       const json=await data.json();
       const filterData=json.results.filter((video)=>video.type==="Trailer");
       const trailer=filterData.length?filterData[0]:json.results[0];
     
       dispatch(addTrailerVideo(trailer))
    }
    useEffect(()=>{getMovieVideos();},[]);
}