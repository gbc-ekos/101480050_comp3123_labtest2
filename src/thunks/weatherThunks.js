import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

export const fetchWeatherData = createAsyncThunk(
    'weather/fetchWeatherData',
    async ({ lat, lon }, { rejectWithValue }) => {
        if (!lat || !lon) {
            return rejectWithValue('City coordinates not provided')
        }

        try {
            const response = await axios.get(
                'https://api.openweathermap.org/data/2.5/weather',
                {
                    params: {
                        lat,
                        lon,
                        appid: API_KEY,
                        units: 'metric',
                    },
                }
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Error fetching weather data'
            )
        }
    }
)

export const fetchForecastData = createAsyncThunk(
    'weather/fetchForecastData',
    async ({ lat, lon }, { rejectWithValue }) => {
        if (!lat || !lon) {
            return rejectWithValue('City coordinates not provided')
        }

        try {
            const response = await axios.get(
                'https://api.openweathermap.org/data/2.5/forecast',
                {
                    params: {
                        lat,
                        lon,
                        appid: API_KEY,
                        units: 'metric',
                    },
                }
            );

            // Need only daily forecast data, so get every 8th element
            response.data.list = response.data.list.filter((_, index) => index % 8 === 0)

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Error fetching forecast data'
            )
        }
    }
)
