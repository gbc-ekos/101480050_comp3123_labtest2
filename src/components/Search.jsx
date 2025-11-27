import {Alert, Autocomplete, Box, CircularProgress, TextField} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import {setSearchInput} from "../slices/searchSlice.js";
import {debouncedFetchCities} from "../thunks/searchThunks.js";
import {setSelectedCity} from "../slices/weatherSlice.js";
import {fetchForecastData, fetchWeatherData} from '../thunks/weatherThunks'


function Search() {
    const dispatch = useDispatch()
    const {searchInput, autocompleteOptions, loading, error} = useSelector(
        (state) => state.search
    )

    const handleInputChange = (event, value) => {
        dispatch(setSearchInput(value))
        debouncedFetchCities(dispatch, value)
    }

    const handleCitySelect = (event, value) => {
        if (value && typeof value === 'object' && value.lat && value.lon) {
            dispatch(setSelectedCity(value))
            dispatch(setSearchInput(value.label))
            dispatch(fetchWeatherData({lat: value.lat, lon: value.lon}))
            dispatch(fetchForecastData({lat: value.lat, lon: value.lon}))
        } else {
            dispatch(setSearchInput(''))
        }
    }

    return (
        <Box sx={{width: {xs: '100%', lg: '60%'}}}>
            {error && (
                <Alert severity="error" sx={{mb: 2}}>
                    {error}
                </Alert>
            )}

            <Autocomplete
                freeSolo
                disablePortal
                options={autocompleteOptions}
                loading={loading}
                inputValue={searchInput}
                onInputChange={handleInputChange}
                onChange={handleCitySelect}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        label="Enter your city"
                        placeholder="Search for a city..."
                        slotProps={{
                            input: {
                                ...params.InputProps,
                                endAdornment: (
                                    <>
                                        {loading ? <CircularProgress color="inherit" size={20}/> : null}
                                        {params.InputProps.endAdornment}
                                    </>
                                ),
                            }
                        }}
                    />
                )}
            />
        </Box>
    )
}

export default Search