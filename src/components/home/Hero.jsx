import { Box, Container, Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        background: `
          linear-gradient(
            rgba(15, 23, 42, 0.75),
            rgba(15, 23, 42, 0.85)
          ),
          url("/images/spirulina-bg.jpg")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3} maxWidth="650px">
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Pure & Powerful
            <Box component="span" sx={{ color: "#22c55e" }}>
              {" "}Spirulina
            </Box>
          </Typography>

          <Typography
            variant="h6"
            sx={{ color: "#cbd5f5", fontWeight: 400 }}
          >
            Tamkor Biotec is a leading manufacturer of high-quality Spirulina,
            produced using scientific, sustainable and quality-controlled
            processes for nutrition, health and wellness.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            {/* <Button
              component={Link}
              to="/products"
              variant="contained"
              size="large"
              sx={{
                bgcolor: "#22c55e",
                color: "#022c22",
                fontWeight: 600,
                px: 4,
                "&:hover": {
                  bgcolor: "#16a34a",
                },
              }}
            >
              Explore Products
            </Button> */}

            <Button
              component={Link}
              to="/contact"
              variant="outlined"
              size="large"
              sx={{
                borderColor: "#22c55e",
                color: "#22c55e",
                fontWeight: 600,
                px: 4,
                "&:hover": {
                  bgcolor: "rgba(34,197,94,0.1)",
                  borderColor: "#22c55e",
                },
              }}
            >
              Contact Us
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
