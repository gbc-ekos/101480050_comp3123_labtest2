import {Box, Typography} from "@mui/material";

function Footer() {
    return (
        <Box component={"footer"} sx={{
            p: 2,
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            zIndex: 1000
        }}>
            <Typography variant={"body2"}>COMP3123 - Lab Test 2</Typography>
            <Typography variant={"body2"}>by Eduard Kosenko - 101480050</Typography>
        </Box>
    )
}

export default Footer