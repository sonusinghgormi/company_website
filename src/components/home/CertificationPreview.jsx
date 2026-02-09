import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button
} from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";

export default function CertificationPreview() {
  return (
    <Box component="section" sx={{ py: 10, bgcolor: "#ffffff" }} id="certifications">
      <Container maxWidth="lg">
        <Grid container spacing={5} alignItems="center">
          
          {/* Left: Content */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, mb: 1, color: "#0f172a" }}
            >
              Certifications & Licenses
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ color: "#475569", mb: 4, maxWidth: 520 }}
            >
              Our manufacturing facility operates under valid government
              approvals ensuring food safety, quality compliance and
              regulatory trust.
            </Typography>

            <Paper
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 3,
                display: "flex",
                gap: 2,
                alignItems: "flex-start",
                mb: 3
              }}
            >
              <VerifiedIcon sx={{ color: "#16a34a", mt: "4px" }} />

              <Box>
                <Typography sx={{ fontWeight: 600, color: "#0f172a" }}>
                  FSSAI Registration (India)
                </Typography>

                <Typography sx={{ color: "#334155", fontSize: 14, mt: 0.5 }}>
                  Licensed under Food Safety and Standards Authority of India
                  (FSS Act, 2006) for safe food manufacturing and distribution.
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#64748b",
                    mt: 1
                  }}
                >
                  Registration No: <b>22219035000786</b><br />
                  Valid Upto: <b>22-02-2030</b>
                </Typography>
              </Box>
            </Paper>

            <Button
              variant="contained"
              sx={{
                bgcolor: "#16a34a",
                "&:hover": { bgcolor: "#15803d" },
                borderRadius: 2,
                px: 3
              }}
            >
              Verified & Government Approved
            </Button>
          </Grid>

          {/* Right: Certificate Image */}
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/images/fssai-certificate.png"
              alt="FSSAI Certification"
              sx={{
                width: "100%",
                borderRadius: 3,
                boxShadow: 6,
                border: "1px solid #e5e7eb"
              }}
            />
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
