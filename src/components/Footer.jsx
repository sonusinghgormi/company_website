import {
  Box,
  Container,
  Grid,
  Typography,
  Link as MuiLink,
  Divider,
} from "@mui/material";
import { Email, Phone, LocationOn } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#0f172a", // same family as navbar
        color: "#e5e7eb",
        mt: 0,
      }}
    >
      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Grid container spacing={4}>

          {/* Company Info */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              TAMKOR BIOTEC
            </Typography>
            <Typography variant="body2" sx={{ color: "#9ca3af" }}>
              High-quality Spirulina manufacturer following scientific,
              sustainable and quality-controlled production standards.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Quick Links
            </Typography>

            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              // { label: "Products", to: "/products" },
              { label: "Contact Us", to: "/contact" },
            ].map((item) => (
              <Typography key={item.label} variant="body2" sx={{ mb: 1 }}>
                <MuiLink
                  component={Link}
                  to={item.to}
                  underline="none"
                  sx={{
                    color: "#9ca3af",
                    "&:hover": { color: "#22c55e" },
                  }}
                >
                  {item.label}
                </MuiLink>
              </Typography>
            ))}

            {[
              { label: "Certifications", id: "certifications" },
            ].map((item) => (
              <Typography key={item.label} variant="body2" sx={{ mb: 1 }}>
                <MuiLink
                  href={`#${item.id}`}
                  underline="none"
                  sx={{
                    color: "#9ca3af",
                    "&:hover": { color: "#22c55e" },
                  }}  
              >    {item.label}
                </MuiLink>
              </Typography>
            ))} 
            
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Contact
            </Typography>

            <Typography variant="body2" sx={{ color: "#9ca3af", mb: 1 }}>
              <LocationOn fontSize="small" sx={{ mr: 1 }} />
              Jhunjhunu, Rajasthan – India
            </Typography>

            <Typography variant="body2" sx={{ color: "#9ca3af", mb: 1 }}>
              <Email fontSize="small" sx={{ mr: 1 }} />
              info@tamkorbiotec.com
            </Typography>

            <Typography variant="body2" sx={{ color: "#9ca3af" }}>
              <Phone fontSize="small" sx={{ mr: 1 }} />
              +91-92810-30822
            </Typography>
          </Grid>

          {/* Certifications */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Certifications
            </Typography>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Box
                component="img"
                src="/images/fssai.png"
                alt="FSSAI"
                sx={{ height: 40, bgcolor: "#fff", p: 0.5, borderRadius: 1 }}
              />
              <Box
                component="img"
                src="/images/msme.png"
                alt="MSME"
                sx={{ height: 40, bgcolor: "#fff", p: 0.5, borderRadius: 1 }}
              />
              <Box
                component="img"
                src="/images/make-in-india.png"
                alt="Make in India"
                sx={{ height: 40, bgcolor: "#fff", p: 0.5, borderRadius: 1 }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Bottom Bar */}
      <Divider sx={{ borderColor: "#1f2937" }} />

      <Container maxWidth="xl">
        <Box
          sx={{
            py: 2,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            textAlign: { xs: "center", md: "left" },
            color: "#9ca3af",
            fontSize: 14,
          }}
        >
          <span>
            © {new Date().getFullYear()} Tamkor Biotec. All rights reserved.
          </span>
          <span>
            Designed & Developed by{" "}
            <span style={{ color: "#22c55e", fontWeight: 500 }}>
              Integrated Corporate Solutions
            </span>
          </span>
        </Box>
      </Container>
    </Box>
  );
}
