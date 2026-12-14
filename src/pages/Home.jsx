
import { Box, Button, Container, Grid, Paper, TextField, Typography, Chip } from "@mui/material";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      {/* Hero Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          bgcolor: "White",
          px: { xs: 2, md: 4 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Typography
          variant="body2"
          sx={{
            bgcolor: "SlateBlue",
            color: "White",
            width: "fit-content",
            px: 3,
            py: 0.8,
            borderRadius: "30px",
            mb: 2,
            fontWeight: "bold",
          }}
        >
          Carpooling for university students
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.75rem" },
            fontWeight: "bold",
            mb: 1,
          }}
        >
          Your ride to campus shared.
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "0.95rem", md: "1.1rem" },
            color: "text.secondary",
            maxWidth: "600px",
            mb: 4,
          }}
        >
          Fill empty seats, cut daily transport costs, and travel with students
        </Typography>

        {/* Search Bar Box */}
        <Box sx={{ width: "100%", maxWidth: "850px" }}>
          <Paper
            elevation={4}
            sx={{
              borderRadius: "14px",
              p: { xs: 2, md: 2.5 },
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "stretch",
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Area"
              placeholder="Where from?"
              size="small"
            />
            <TextField
              fullWidth
              label="University"
              placeholder="Which campus?"
              size="small"
            />
            <TextField
              fullWidth
              label="Time"
              placeholder="Class starts at?"
              size="small"
            />
            <Button
              variant="contained"
              sx={{
                bgcolor: "DarkOrange",
                color: "White",
                borderRadius: "10px",
                px: 4,
                py: { xs: 1.2, md: 0 },
                minWidth: { md: "130px" },
                "&:hover": { bgcolor: "#e67e00" },
              }}
            >
              Search
            </Button>
          </Paper>
        </Box>
      </Box>

      {/* Action Cards Section */}
      <Box sx={{ bgcolor: "White", pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h5"
              sx={{ fontSize: { xs: "1.35rem", md: "1.75rem" }, fontWeight: "bold" }}
            >
              What do you want to do?
            </Typography>
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: "1.1rem", md: "1.35rem" }, color: "text.secondary" }}
            >
              Pick one to get Started.
            </Typography>
          </Box>

          <Grid container spacing={4} alignItems="stretch">
            {/* Card 1 */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  component="img"
                  src="../../Search Image.jpeg"
                  alt="Search for Ride"
                  sx={{
                    width: "100%",
                    maxWidth: "350px",
                    height: { xs: "200px", sm: "240px" },
                    objectFit: "cover",
                    borderRadius: "12px",
                    mb: 2,
                  }}
                />
                <Typography
                  sx={{
                    color: "DarkGreen",
                    fontSize: { xs: "1.05rem", md: "1.2rem" },
                    mb: 3,
                  }}
                >
                  Looking for a ride? Find students heading to your campus and save money.
                </Typography>
                <Box sx={{ display: "flex", gap: 1, justifyContent: "center", flexWrap: "wrap", mb: 2 }}>
                  <Chip sx={{ bgcolor: "DarkBlue", color: "OldLace", "&:hover": { bgcolor: "CadetBlue" } }} label="Students only" size="small" />
                  <Chip sx={{ bgcolor: "DarkBlue", color: "OldLace", "&:hover": { bgcolor: "CadetBlue" } }} label="Live seats" size="small" />
                  <Chip sx={{ bgcolor: "DarkBlue", color: "OldLace", "&:hover": { bgcolor: "CadetBlue" } }} label="Low price" size="small" />
                </Box>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    maxWidth: "240px",
                    color: "White",
                    bgcolor: "DarkCyan",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: "Navy",
                      transform: "scale(1.04)",
                    },
                  }}
                  onClick={() => navigate("/find-trip")}
                >
                  Search for Ride
                </Button>
              </Paper>
            </Grid>

            {/* Card 2 */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  component="img"
                  src="../../Tawsila.jpeg"
                  alt="Create a trip"
                  sx={{
                    width: "100%",
                    maxWidth: "350px",
                    height: { xs: "200px", sm: "240px" },
                    objectFit: "cover",
                    borderRadius: "12px",
                    mb: 2,
                  }}
                />
                <Typography
                  sx={{
                    color: "DarkGreen",
                    fontSize: { xs: "1.05rem", md: "1.2rem" },
                    mb: 3,
                  }}
                >
                  Have empty seats? Share your ride and split the cost.
                </Typography>
                <Box sx={{ display: "flex", gap: 1, justifyContent: "center", flexWrap: "wrap", mb: 2 }}>
                  <Chip sx={{ bgcolor: "DarkBlue", color: "OldLace", "&:hover": { bgcolor: "CadetBlue" } }} label="Students only" size="small" />
                  <Chip sx={{ bgcolor: "DarkBlue", color: "OldLace", "&:hover": { bgcolor: "CadetBlue" } }} label="Live seats" size="small" />
                  <Chip sx={{ bgcolor: "DarkBlue", color: "OldLace", "&:hover": { bgcolor: "CadetBlue" } }} label="Low price" size="small" />
                </Box>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    maxWidth: "240px",
                    color: "White",
                    bgcolor: "DarkCyan",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: "Navy",
                      transform: "scale(1.04)",
                    },
                  }}
                  onClick={() => navigate("/create-trip")}
                >
                  Create a trip
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Footer />
    </>
  );
}
   
   