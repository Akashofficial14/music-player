import { createSlice, isPlain } from "@reduxjs/toolkit";
import { songs } from '../data/data'
var index = Math.floor(Math.random() * songs.length)
const initialState = {
    isPlaying: false,
    currentIdx:index,
    currentSong: {
        id: index,
        song: songs[index].song,
        url: songs[index].url,
        image: songs[index].image,
        duration: songs[index].duration,
    }
}
const playerSlice = createSlice({
    // state or actions(state change karne ke liye) diye jate hai
    // jo slice bani hai uski initial state kya hai, name kya hai createSlice jo import kiya hai wo redux store ko  batata hai 
    // reducer ke andar action banega ye function ke jaise hote hai par call nhi hote dispatch hote hai
    // initial state me data aayega
    name: "player",
    initialState,
    reducers: {
        setCurrentSong: (state, action) => {
            state.currentSong = action.payload;
            state.isPlaying=true;
            //isme current song set kar rhe hai jo intial state ka current song hai wo action perform ho uske barabr hoga(click)
        },
        play:(state)=>{
             state.isPlaying=true
        },
           pause:(state)=>{
             state.isPlaying=false
        },
        prev:(state)=>{
            //state matalb initiall state jo bhi song hoga wo initial state ke currentsong mejata hai click karne par ya aise bhi
            if(state.currentIdx>0){
                state.currentIdx-=1
            }
            // else me agar pehla gana aata hai to idx value aakhir gane ki daal do
            else{
                state.currentIdx=songs.length-1
            }
              state.currentSong=songs[state.currentIdx]
        },
//         songs ek array hai (jaise [song1, song2, song3, ...]).
// state.currentIdx ek number hai (maan lo 2).
// songs[state.currentIdx] matlab: array ke index 2 par jo song hai, wahi le lo.
// state.currentSong = ... matlab: us song ko store ke andar currentSong property me daal do.
         next:(state)=>{
            if((state.currentIdx>=0) && (state.currentIdx<songs.length-1)){
                //length-1 se chota matlab 4 gane to length 3 to 3 se chota ho tab ye chale
                state.currentIdx+=1
            }
            //aakhiri song aayega tab +1 nhi hoga to pehla gana daal do
            else{
                state.currentIdx=0
            }
             state.currentSong=songs[state.currentIdx]
        }
    },
})
export default playerSlice.reducer;
export const { setCurrentSong,play,pause,prev,next} = playerSlice.actions;