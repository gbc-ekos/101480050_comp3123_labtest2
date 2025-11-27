import { createSlice } from '@reduxjs/toolkit'
import { fetchCities } from '../thunks/searchThunks'

const initialState = {
    searchInput: '',
    autocompleteOptions: [],
    loading: false,
    error: null,
}

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearchInput: (state, action) => {
            state.searchInput = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCities.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchCities.fulfilled, (state, action) => {
                state.loading = false
                state.autocompleteOptions = action.payload
            })
            .addCase(fetchCities.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload || 'Error fetching cities'
                state.autocompleteOptions = []
            })
    },
})

export const { setSearchInput } = searchSlice.actions
export default searchSlice.reducer