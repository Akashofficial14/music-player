import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { play ,pause,prev,next} from "../feature/playerslice";
// store 1 main state hai jo ki multiple states as a slices store karta hai state ka naam player as a key rhta hai or intiial state
// value hoti hai
const Playerbox = () => {
  const { currentSong, isPlaying } = useSelector((state) => state.player);
  //all state me se jis state ka naam player hai uskiinitial state me se information destructor ki useSelector se
  var audioRef=useRef(null)
  var dispatch=useDispatch(null)
          useEffect(() => {
            if(isPlaying){
              audioRef.current.play()
            }
          else{
           audioRef.current.pause()
          }
          }, [currentSong,isPlaying])
          // [] ke andar jo likha hai wo useEffect ko control kar rha hai agar inme chnages ho to useEffect chalega warna nahi

        // seedha hai action perform karne ke liye dispatch ka use hota hai
    // to dispatch ka use sirf yaha par hai matlab buttons handle karne ke liye ye play or pause use karega jo action hamne diye hai
          var handleToggle= ()=>{
                if(isPlaying){
                  dispatch(pause())
                }
                else{
                  dispatch(play())
                }
          }
  return (
    <div className="right h-full w-1/2 flex gap-3 flex-col justify-center items-center">
      <audio ref={audioRef} src={currentSong.url}></audio>
      {/* yaha se current audio ke url ka refrence Audioref me pass kiya  */}
      <img
        className="h-8/12 w-full rounded-xl object-cover"
        src={currentSong.image}
        alt=""
      />
      <h3 className="text-3xl text-white">{currentSong.song}</h3>
      <h3 className="text-2xl text-white">{currentSong.duration}</h3>
      <div className="player flex text-5xl gap-5 text-white">
        <h3 onClick={()=>{dispatch(prev())}} className="backward rounded-2xl ">
          <i className="ri-skip-back-mini-fill"></i>
        </h3>
        <h3 onClick={handleToggle} className="play rounded-2xl">
          {isPlaying?<i class="ri-pause-line"></i>:<i className="ri-play-fill"></i>}
          
        </h3>
        <h3 onClick={()=>{dispatch(next())}} className="forward rounded-2xl">
          <i className="ri-skip-forward-mini-fill"></i>
        </h3>
      </div>
    </div>
  );
};

export default Playerbox;
