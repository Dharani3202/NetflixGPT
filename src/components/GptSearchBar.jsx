import { useSelector } from "react-redux";
import { useRef } from "react";
import lang from "../utils/languageConstants";
import openai from "../utils/openai";
const GptSearchBar=()=>
{  const langKey=useSelector((state)=>state.config.lang);
    const searchText=useRef(null);
    console.log(langKey)
    const handleGptSearchClick=async ()=>
    {
         console.log("Search text:", searchText.current.value);
         const gptQuery="Act as a movie recommendation engine. Recommend movies based on the following query: "+searchText.current.value+"Example output should be in commas and recommend only 5 movies as shown for refference 1)Don 2)Sholay 3)Dangal 4)3 Idiots 5)Bahubali";
         const gptResults=await openai.chat.completions.create(
            {
                messages:[{role:"user",content:gptQuery}],
                model:"gpt-3.5-turbo"
            });
            console.log("GPT Results:",gptResults.choices?.[0]?.message.content);
    };
 
    return (
        <div className="pt-[10%] flex justify-center">
           <form className="w-1/2 bg-black grid grid-cols-12" onSubmit={(e)=>e.preventDefault()}>
            <input ref={searchText} type="text" className="p-4 m-4 bg-white text-black col-span-9" placeholder={lang[langKey].gptSearchPlaceHolder}/>
            <button  onClick={handleGptSearchClick} className="py-2 px-4 bg-red-700 text-white rounded-lg col-span-3">{lang[langKey].search}</button>
           </form>
        </div>
    );
}
export default GptSearchBar;