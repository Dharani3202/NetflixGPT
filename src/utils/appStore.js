
import { configureStore } from "@reduxjs/toolkit";
import userSliceReducer from './userSlice.js'
import moviesReducer from './moviesSlice.js'
import gptReducer from './gptSlice.js'
import configReducer from './configSlice.js'
const appStore=configureStore(
    {
        reducer:{
           user:userSliceReducer,
           movies:moviesReducer,
           gpt:gptReducer,
           config:configReducer
        }
    }
)
export default appStore;