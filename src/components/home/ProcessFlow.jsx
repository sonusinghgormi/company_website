import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Stack
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const processSteps = [
  "Pure water selection",
  "Culture preparation",
  "Open raceway pond cultivation",
  "Continuous monitoring of pH, temperature & sunlight",
  "Harvesting through filtration",
  "Washing with clean water",
  "Low-temperature drying to preserve nutrients",
  "Grinding into fine powder",
  "Strict quality testing",
  "Hygienic packaging"
];

export default function ProcessFlow() {
  return (
    <Box
      component="section"
      sx={{
        py: 10,
        bgcolor: "#f8fafc"
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: "#0f172a"
          }}
        >
          Spirulina Production Process
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            mb: 5,
            color: "#475569",
            maxWidth: 750
          }}
        >
          Our scientifically controlled production process ensures purity,
          safety and maximum nutritional value at every stage.
        </Typography>

        {/* Main Layout */}
        <Grid container spacing={5} alignItems="flex-start">
          {/* LEFT: Steps */}
          <Grid
            item
            xs={12}
            md={6}
            order={{ xs: 2, md: 1 }}
          >
            <Stack spacing={2}>
              {processSteps.map((step, index) => (
                <Paper
                  key={index}
                  elevation={2}
                  sx={{
                    p: 2.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    borderRadius: 2,
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateX(6px)",
                      boxShadow: 6
                    }
                  }}
                >
                  {/* Step Number */}
                  <Box
                    sx={{
                      minWidth: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: "#22c55e",
                      color: "#022c22",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700
                    }}
                  >
                    {index + 1}
                  </Box>

                  {/* Step Text */}
                  <Typography
                    sx={{
                      fontWeight: 500,
                      color: "#334155"
                    }}
                  >
                    {step}
                  </Typography>

                  <ArrowForwardIosIcon
                    sx={{
                      ml: "auto",
                      fontSize: 16,
                      color: "#94a3b8"
                    }}
                  />
                </Paper>
              ))}
            </Stack>
          </Grid>

          {/* RIGHT: Image */}
          <Grid
            item
            xs={12}
            md={6}
            order={{ xs: 1, md: 2 }}
          >
            <Box
              sx={{
                position: { md: "sticky" },
                top: 100
              }}
            >
              <Box
                component="img"
                src="/images/spirulina-processss.png"
                alt="Spirulina Production Process"
                sx={{
                  width: "100%",
                  borderRadius: 3,
                  boxShadow: 6,
                  bgcolor: "#ffffff",
                  p: 2
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
