import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Divider
} from "@mui/material";

export default function AboutUs() {
  return (
    <Box sx={{ bgcolor: "#f9fafb" }}>

      {/* ================= HERO ================= */}
      <Box
        sx={{
          py: 12,
          background: "linear-gradient(135deg,#e6f7f1,#ffffff)",
          textAlign: "center"
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              color: "#064e3b",
              mb: 2,
              transition: "0.4s",
              "&:hover": { letterSpacing: 1 }
            }}
          >
            About Tamkor Biotec
          </Typography>

          <Typography sx={{ color: "#475569", fontSize: 18 }}>
            A science-backed Spirulina manufacturing company focused on purity,
            sustainability and nutritional excellence.
          </Typography>
        </Container>
      </Box>

      {/* ================= WHO WE ARE ================= */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight={700} color="#064e3b" gutterBottom>
              Who We Are
            </Typography>

            <Typography sx={{ color: "#475569", mb: 2, lineHeight: 1.8 }}>
              Tamkor Biotec, operating under Integrated Corporate Solutions, is a
              Rajasthan-based Spirulina manufacturer dedicated to producing
              premium-grade Spirulina through scientifically controlled processes.
            </Typography>

            <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
              From cultivation to final packaging, every step is monitored for
              hygiene, pH balance, temperature and nutritional integrity.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/images/spirulina-farm.jpg"
              alt="Spirulina Cultivation"
              sx={{
                width: "100%",
                borderRadius: 4,
                boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                transition: "0.5s",
                "&:hover": { transform: "scale(1.04)" }
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* ================= PROCESS ================= */}
      <Box sx={{ bgcolor: "#ffffff", py: 12 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            fontWeight={700}
            color="#064e3b"
            textAlign="center"
            gutterBottom
          >
            Our Scientific Process
          </Typography>

          <Grid container spacing={4} mt={4}>
            {[
              ["Controlled Cultivation", "Open raceway ponds with continuous monitoring."],
              ["Chemical-Free Processing", "No chemicals or preservatives used."],
              ["Low-Temperature Drying", "Preserves proteins & antioxidants."],
              ["Quality Control", "Every batch tested for purity & safety."]
            ].map((item, i) => (
              <Grid item xs={12} md={3} key={i}>
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 4,
                    transition: "0.4s",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
                    }
                  }}
                >
                  <CardContent>
                    <Typography fontWeight={700} mb={1} color="#064e3b">
                      {item[0]}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#475569" }}>
                      {item[1]}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ================= PRODUCTS ================= */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/images/spirulina-product.jpg"
              alt="Spirulina Products"
              sx={{
                width: "100%",
                borderRadius: 4,
                boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                transition: "0.5s",
                "&:hover": { transform: "scale(1.04)" }
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight={700} color="#064e3b" gutterBottom>
              Products & Innovation
            </Typography>

            <Typography sx={{ color: "#475569", mb: 2, lineHeight: 1.8 }}>
              Tamkor Biotec is among the few companies to develop flavored
              Spirulina powder while maintaining complete nutritional value.
            </Typography>

            <Typography sx={{ color: "#475569", lineHeight: 1.8 }}>
              Available in Orange, Chocolate, Coconut and Vanilla — all natural,
              clean-label and chemical-free.
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* ================= CERTIFICATIONS ================= */}
      <Box sx={{ bgcolor: "#e6f7f1", py: 10 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            fontWeight={700}
            color="#064e3b"
            textAlign="center"
            gutterBottom
          >
            Certifications & Trust
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 6,
              mt: 4,
              flexWrap: "wrap"
            }}
          >
            <Box
              component="img"
              src="/images/make-in-india.png"
              height={80}
              sx={{ transition: "0.3s", "&:hover": { transform: "scale(1.1)" } }}
            />
            <Box
              component="img"
              src="/images/msme.png"
              height={80}
              sx={{ transition: "0.3s", "&:hover": { transform: "scale(1.1)" } }}
            />
          </Box>
        </Container>
      </Box>

      {/* ================= CLOSING ================= */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Divider sx={{ mb: 4 }} />
        <Typography align="center" sx={{ color: "#475569", fontSize: 16 }}>
          Tamkor Biotec stands for purity, innovation and responsibility —
          delivering nature’s most powerful superfood with trust and transparency.
        </Typography>
      </Container>

    </Box>
  );
}
