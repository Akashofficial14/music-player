import { configureStore } from '@reduxjs/toolkit'
import playerReducer from '../feature/playerSlice'
var store= configureStore({ //configure store call kiya same as function
    //diffrent self banata hai (1self=1slice) dukaan ke jaise ye state store karte hai
    //slice ke andar state or function hota hai jo state ko manupilate karta hai
  reducer: {
    player:playerReducer, //name slice ka or action jo export kiye the
  },   
})
export default store