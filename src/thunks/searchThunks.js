import {createAsyncThunk} from '@reduxjs/toolkit'
import axios from "axios";

let debounceTimer = null

export const fetchCities = createAsyncThunk(
    'search/fetchCities',
    async (query, {rejectWithValue}) => {
        if (!query || query.trim().length < 2) {
            return []
        }

        const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

        if (!API_KEY) {
            return rejectWithValue('API key not configured')
        }

        try {
            const response = await axios.get(
                'https://api.openweathermap.org/geo/1.0/direct',
                {
                    params: {q: query, limit: 5, appid: API_KEY},
                }
            )

            const data = await response.data
            return data.map((city) => ({
                label: `${city.name}${city.state ? ', ' + city.state : ''}, ${city.country}`,
                ...city,
            }))
        } catch (e) {
            return rejectWithValue(`Error fetching cities: ${e.message ?? e.toString()}. Please try again.`)
        }
    }
)

export const debouncedFetchCities = (dispatch, query) => {
    if (debounceTimer) {
        clearTimeout(debounceTimer)
    }

    debounceTimer = setTimeout(() => {
        dispatch(fetchCities(query))
    }, 250)
}
