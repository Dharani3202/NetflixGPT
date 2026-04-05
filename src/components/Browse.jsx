import Header from "./Header";
import { auth } from "../utils/firebase";
import { signOut } from "firebase/auth";
import { API_OPTIONS } from "../utils/constants";
import { useNowPlayingMovies } from "../hooks/useNowPlayingMovies";
import {usePopularMovies} from "../hooks/usePopularMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import GptSearchPage from "./GptSearchPage";
import { useDispatch, useSelector } from "react-redux";
import { toggleGptSearchView } from "../utils/gptSlice";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
  import { changeLanguage } from "../utils/configSlice";
  import lang from "../utils/languageConstants";
const Browse=()=>
  
{   
  useNowPlayingMovies();
  usePopularMovies();
  const dispatch=useDispatch();
  const showGptSearchView=useSelector((state)=>state.gpt.showGptSearchView)
  const handleGptSearchClick=()=>
  {
    dispatch(toggleGptSearchView());
  }
  const handleLanguageChange=(e)=>
  { console.log(e.target.value);
   dispatch(changeLanguage(e.target.value));
  }
    const handleSignOutButton=()=>
{
  signOut(auth)
  .then(() => {
    console.log("User signed out");
  })
  .catch((error) => {
    console.log("Error:", error);
  });
  
}
    return(
      <div className="">
        <div className="flex justify-between" >
           <Header/>
           <div className="flex m-7 ">
            {console.log("showGptSearchView:",showGptSearchView)}
           {showGptSearchView&&(<select className="bg-white text-black mr-1 " onChange={handleLanguageChange}>
               {SUPPORTED_LANGUAGES.map((lang) => (
                 <option key={lang.identifier} value={lang.identifier}>
                   {lang.name}
                 </option>
               ))}
            </select>)}
            <button className="bg-white text-black" onClick={handleGptSearchClick}>GPT Search</button>
            <img className="mx-1 rounded-lg" src="https://occ-0-6216-3662.1.nflxso.net/dnm/api/v6/SO2HoVCx33X8phZh2pZZmQ4QgNY/AAAABf7EMnYmiegBSxWjOTXkzTXkTcjuH2w4uIhr6OStUdFTLZtS6UmB0s8Ht7poTk5TE1f2ppZf4Cy7eYIEo26z_OyNP7j36CA.png?r=e6e"/>
            <button className="font-bold  text-black bg-white mx-1"   onClick={handleSignOutButton}>Sign out</button>
           </div>
        </div>
        <div>
          {showGptSearchView?<GptSearchPage/>:<><MainContainer/>
          <SecondaryContainer/></>}
        
        </div>
     </div>

    )
}
export default Browse;