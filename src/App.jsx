import './App.css'
import {ThemeProvider} from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import {darkTheme} from './theme'

import Footer from "./components/Footer.jsx";
import {Box, Container, Typography} from "@mui/material";
import Search from "./components/Search.jsx";
import Weather from "./components/Weather.jsx";

function App() {

    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline/>
            <Box sx={{display: "flex", flexDirection: "column", minHeight: "100vh", width: "100%", overflow: "auto"}}>
                <Container sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 3,
                    py: 4
                }}>
                    <Typography variant="h1" sx={{textAlign: "center"}}>Weather Forecast</Typography>
                    <Search/>
                    <Weather/>
                </Container>
                <Footer/>
            </Box>
        </ThemeProvider>
    )
}

export default App
