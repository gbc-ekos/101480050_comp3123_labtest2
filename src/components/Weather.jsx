import {Alert, Box, Card, CardContent, CircularProgress, Container, Grid, Typography} from "@mui/material";
import LocationPinIcon from '@mui/icons-material/LocationPin';
import {useSelector} from "react-redux";

const getWeatherIconUrl = (id) => `https://openweathermap.org/img/wn/${id}@2x.png`

function DayCard({day}) {
    const date = new Date(day.dt * 1000)
    const dayName = date.toLocaleDateString('en-US', {weekday: 'short'});
    const weatherIcon = getWeatherIconUrl(day.weather[0].icon);
    return (
        <Card variant="elevation" sx={{minWidth: 'fit-content'}}>
            <CardContent>
                <Typography textAlign="center" variant="h6" gutterBottom>{dayName}</Typography>
                <img src={weatherIcon} alt={day.weather[0].description}></img>
                <Typography textAlign="center" variant="body1">{day.main.temp} °C</Typography>
            </CardContent>
        </Card>
    )
}

function Weather() {
    const {selectedCity, currentWeather, forecast, loading, error} = useSelector((state) => state.weather);

    if (!selectedCity) {
        return null
    }

    if (loading) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', py: 4}}>
                <CircularProgress/>
            </Box>
        )
    }

    if (error) {
        return (
            <Alert severity="error" sx={{my: 2}}>
                {error}
            </Alert>
        )
    }

    if (!currentWeather || !forecast) {
        return null
    }

    return (
        <Container sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            flexWrap: {xs: 'wrap', lg: 'nowrap'},
            width: {xs: '100%', lg: 'auto'},
            gap: 1,
        }}>
            <Card variant="outlined" sx={{width: {xs: '100%', lg: '15%'},}}>
                <CardContent sx={{display: "flex", flexDirection: "column", gap: 1, height: "100%"}}>
                    <Typography
                        variant="h6">{new Date(currentWeather.dt * 1000).toLocaleDateString('en-US', {weekday: 'long'})}</Typography>
                    <Typography variant="body1">{new Date(currentWeather.dt * 1000).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                    })}</Typography>
                    <Typography variant="body1"><LocationPinIcon
                        fontSize="small"/>{selectedCity.name}, {selectedCity.country}</Typography>
                    <Box sx={{flexGrow: 1}}></Box>
                    <Typography variant="h5">{currentWeather.main.temp} °C</Typography>
                    <Typography variant="body1">{currentWeather.weather[0].description}</Typography>
                </CardContent>
            </Card>
            <Card variant="outlined" sx={{flex: 1}}>
                <CardContent>
                    <Grid container spacing={1} columns={4}>
                        <Grid size={3}>
                            <Typography>Feels Like</Typography>
                        </Grid>
                        <Grid size={1}>
                            <Typography textAlign="end">{currentWeather.main.feels_like} °C</Typography>
                        </Grid>


                        <Grid size={3}>
                            <Typography>Minimum Temperature</Typography>
                        </Grid>
                        <Grid size={1}>
                            <Typography textAlign="end">{currentWeather.main.temp_min} °C</Typography>
                        </Grid>

                        <Grid size={3}>
                            <Typography>Maximum Temperature</Typography>
                        </Grid>
                        <Grid size={1}>
                            <Typography textAlign="end">{currentWeather.main.temp_max} °C</Typography>
                        </Grid>

                        <Grid size={3}>
                            <Typography>Air Pressure</Typography>
                        </Grid>
                        <Grid size={1}>
                            <Typography textAlign="end">{currentWeather.main.pressure} hPa</Typography>
                        </Grid>

                        <Grid size={3}>
                            <Typography>Humidity</Typography>
                        </Grid>
                        <Grid size={1}>
                            <Typography textAlign="end">{currentWeather.main.humidity} %</Typography>
                        </Grid>

                        <Grid size={3}>
                            <Typography>Wind</Typography>
                        </Grid>
                        <Grid size={1}>
                            <Typography textAlign="end">{currentWeather.wind.speed} m/s</Typography>
                        </Grid>
                    </Grid>
                    <Box sx={{height: 20}}></Box>
                    <Box sx={{display: 'flex', flexDirection: "row", justifyContent: {lg: 'center'} ,gap: 2, overflowX: {xs: 'scroll', lg: 'hidden'}}}>
                        {forecast.list.map((day, index) => <DayCard day={day} key={index}/>)}
                    </Box>

                </CardContent>
            </Card>
        </Container>
    )
}

export default Weather;