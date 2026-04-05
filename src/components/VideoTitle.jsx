const VideoTitle=(props)=>
{
    return (<div className="absolute text-white bg-gradient-to-r pt-16 px-20">
        <div className="px-12">
        <h1 className="text-6xl font-bold">{props.title}</h1>
        <p className="py-6 text-lg w-2/3">{props.overview}</p>
        </div>
        <div>
            <button className=" hover:bg-white  hover:text-black bg-white/30 w-32 text-white px-4 py-2 rounded">▶️Play</button>
            <button className="hover:bg-white  hover:text-black bg-white/30 w-32 text-white px-4 py-2 rounded mx-2">More Info</button>
        </div>
    </div>);
}
export default VideoTitle;