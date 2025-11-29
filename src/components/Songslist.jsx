import React from 'react'
import { songs } from '../data/data'
import { setCurrentSong } from '../feature/playerslice'
import { useDispatch } from 'react-redux'
const Songslist = () => {
 var dispatch= useDispatch(null)
  return (
    <div className='left h-full w-1/2 flex '>
      <div className="songContainer h-full w-full flex flex-wrap justify-start items-center gap-5 "> 
        {/* ye sabse badi galti kar rha tha jisse structure kharab ho rha tha baar baar ye container bhi ui me return karwa rha tha 
        jabki sirf songs ka ui return karwana hai */}
      {songs.map((songs,idx)=>{
      return (
          <div id={idx} onClick={()=>{
          dispatch(setCurrentSong(songs))
          // isse action set kiya hai setcurrentsong ki value update kardi click karne paer wo intial state ke current song me add ki
          }} className="song h-[205px] w-[195px] rounded-2xl flex flex-col justify-center items-center ">
            <img className='h-9/12 w-full rounded-2xl' src={songs.image} alt="" />
            <h3 className='text-xl text-white'>{songs.song}</h3>
            <h3 className='text-xl text-white'>{songs.duration}</h3>
          </div>
    
      )
    })}
        </div>
    
    </div>
  )
}

export default Songslist
