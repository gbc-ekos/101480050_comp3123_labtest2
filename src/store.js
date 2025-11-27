import { configureStore } from '@reduxjs/toolkit'
import searchReducer from './slices/searchSlice'
import weatherReducer from './slices/weatherSlice'

export const store = configureStore({
    reducer: {
        search: searchReducer,
        weather: weatherReducer,
    },
})