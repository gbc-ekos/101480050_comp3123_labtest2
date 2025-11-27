import {createSlice} from '@reduxjs/toolkit'
import { fetchWeatherData, fetchForecastData } from '../thunks/weatherThunks'

const initialState = {
    selectedCity: null,
    currentWeather: null,
    forecast: null,
    loading: false,
    error: null,
}

const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
        setSelectedCity: (state, action) => {
            state.selectedCity = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeatherData.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchWeatherData.fulfilled, (state, action) => {
                state.loading = false
                state.currentWeather = action.payload
            })
            .addCase(fetchWeatherData.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            // Forecast
            .addCase(fetchForecastData.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchForecastData.fulfilled, (state, action) => {
                state.loading = false
                state.forecast = action.payload
            })
            .addCase(fetchForecastData.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
    }
})

export const {setSelectedCity} = weatherSlice.actions
export default weatherSlice.reducer
