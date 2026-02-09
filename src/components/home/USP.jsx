import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

const uspData = [
  {
    title: "World’s First Flavored Spirulina",
    desc: "Pioneers in developing flavored Spirulina powder for enhanced taste and consumer acceptance."
  },
  {
    title: "Multiple Natural Flavors",
    desc: "Available in Orange, Chocolate, Coconut and Vanilla flavors without artificial additives."
  },
  {
    title: "High Production Capacity",
    desc: "Manufacturing capacity up to 2 tons per month to meet bulk and industrial demand."
  },
  {
    title: "100% Natural & Chemical-Free",
    desc: "Produced without chemicals, preservatives or synthetic colorants."
  },
  {
    title: "Scientific & Controlled Process",
    desc: "Cultivated and processed under strictly monitored scientific parameters."
  },
  {
    title: "Low-Temperature Drying",
    desc: "Advanced drying technology preserves proteins, vitamins and antioxidants."
  },
  {
    title: "Spirulina Oil Extraction",
    desc: "Specialized extraction process to obtain Spirulina oil in its purest form."
  },
  {
    title: "Strict Quality Control",
    desc: "Every batch undergoes rigorous quality testing before packaging."
  },
  {
    title: "Wide Industrial Applications",
    desc: "Ideal for nutraceutical, pharmaceutical, food and health supplement industries."
  },
  {
    title: "Sustainable Production",
    desc: "Eco-friendly cultivation practices with minimal environmental impact."
  }
];

export default function USP() {
  return (
    <Box component="section" sx={{ py: 10, bgcolor: "#f8fafc" }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, mb: 1, color: "#0f172a" }}
        >
          Our Unique Strengths (USP)
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{ mb: 5, color: "#475569", maxWidth: 750 }}
        >
          What makes Tamkor Biotec a trusted and innovative Spirulina manufacturer.
        </Typography>

        {/* USP Cards */}
        <Grid container spacing={3}>
          {uspData.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                elevation={2}
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: 6
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {/* Icon */}
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      mb: 2,
                      borderRadius: 2,
                      bgcolor: "#e6ffed",
                      color: "#16a34a",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <StarIcon />
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1, color: "#0f172a" }}
                  >
                    {item.title}
                  </Typography>

                  <Typography variant="body2" sx={{ color: "#334155" }}>
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
