import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const benefitsData = [
  "Stops malnutrition and improves overall nutrition",
  "Eliminates iron deficiency and anemia",
  "Prevents arsenic poisoning",
  "Supports diabetes treatment",
  "Helps fight cancer naturally",
  "Boosts brain health and focus",
  "Enhances heart health",
  "Strengthens the immune system",
  "Aids healthy weight loss",
  "Provides strong anti-aging benefits",
  "Detoxifies and improves skin health",
  "Improves vision and eye health",
  "Reduces risk of stroke and heart attack"
];

export default function Benefits() {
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
          Health Benefits of Spirulina
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            mb: 4,
            color: "#475569",
            maxWidth: 700
          }}
        >
          Spirulina is a powerful superfood packed with essential nutrients
          that support overall health, immunity and vitality.
        </Typography>

        {/* Benefits Grid */}
        <Grid container spacing={3}>
          {benefitsData.map((benefit, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  height: "100%",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  borderRadius: 3,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 6
                  }
                }}
              >
                <CheckCircleIcon
                  sx={{
                    color: "#22c55e",
                    fontSize: 28,
                    mt: "2px"
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{
                    color: "#334155",
                    fontWeight: 500
                  }}
                >
                  {benefit}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
