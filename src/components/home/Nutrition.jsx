import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Divider
} from "@mui/material";
import ScienceIcon from "@mui/icons-material/Science";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";

export default function Nutrition() {
  return (
    <Box
      component="section"
      sx={{
        py: 10,
        bgcolor: "#ffffff"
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
          Nutritional Composition of Spirulina
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            mb: 5,
            color: "#475569",
            maxWidth: 750
          }}
        >
          Spirulina is one of the most nutrient-dense superfoods on Earth,
          containing high-quality protein, essential vitamins, minerals and
          powerful antioxidants.
        </Typography>

        <Grid container spacing={4}>
          {/* Protein */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 3,
                textAlign: "center",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 8
                }
              }}
            >
              <FitnessCenterIcon sx={{ fontSize: 46, color: "#22c55e" }} />
              <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>
                High Protein Content
              </Typography>
              <Typography sx={{ mt: 1, color: "#334155" }}>
                Contains <b>65–70% complete protein</b> with all essential
                amino acids, making it an excellent plant-based protein source.
              </Typography>
            </Paper>
          </Grid>

          {/* Vitamins & Minerals */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 3,
                textAlign: "center",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 8
                }
              }}
            >
              <ScienceIcon sx={{ fontSize: 46, color: "#22c55e" }} />
              <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>
                Rich in Vitamins & Minerals
              </Typography>
              <Typography sx={{ mt: 1, color: "#334155" }}>
                Loaded with Vitamins <b>A, B1, B2, B6, B12, C & E</b> and
                essential minerals like <b>Iron, Calcium, Magnesium, Zinc</b>.
              </Typography>
            </Paper>
          </Grid>

          {/* Antioxidants */}
          <Grid item xs={12} md={4}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 3,
                textAlign: "center",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 8
                }
              }}
            >
              <LocalFloristIcon sx={{ fontSize: 46, color: "#22c55e" }} />
              <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>
                Powerful Antioxidants
              </Typography>
              <Typography sx={{ mt: 1, color: "#334155" }}>
                Contains <b>Phycocyanin, Chlorophyll, Beta-carotene</b> and
                <b> Omega-6 (GLA)</b> which help detoxification and fight
                oxidative stress.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Bottom Highlight */}
        <Divider sx={{ my: 6 }} />

        <Paper
          elevation={1}
          sx={{
            p: 4,
            borderLeft: "6px solid #22c55e",
            bgcolor: "#f8fafc",
            borderRadius: 2
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            Why Spirulina is Called a Superfood?
          </Typography>
          <Typography sx={{ color: "#334155" }}>
            Spirulina provides more nutrients per gram than most foods,
            supporting immunity, energy levels, detoxification and overall
            well-being — all in a completely natural form.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
