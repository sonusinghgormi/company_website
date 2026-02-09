import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress
} from "@mui/material";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzx9FQ1xXrnMQbkl0cIl-mrn0ze5kCdySXmU0zDUZ4X6vT6pexD7TNGgv6AqvbVqh0g/exec";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      setSuccess("✅ Message sent successfully! We’ll contact you soon.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setError("❌ Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ bgcolor: "#f8fafc", py: 10 }}>
      <Container maxWidth="lg">

        {/* ================= TITLE ================= */}
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontWeight: 800,
            color: "#064e3b",
            mb: 2
          }}
        >
          Contact Us
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#475569",
            mb: 6
          }}
        >
          Have questions, bulk orders or business inquiries?  
          Fill the form below and our team will reach out.
        </Typography>

        <Grid container spacing={8}>

          {/* ================= FORM ================= */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                borderRadius: 3,
                transition: "0.4s",
                "&:hover": { boxShadow: 10 }
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 3, color: "#0f172a" }}
              >
                Send Us a Message
              </Typography>

              {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Message"
                  name="message"
                  multiline
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  sx={{ mb: 3 }}
                />

                <Button
                  type="submit"
                  fullWidth
                  disabled={loading}
                  sx={{
                    bgcolor: "#22c55e",
                    color: "#ffffff",
                    fontWeight: 700,
                    py: 1.4,
                    "&:hover": { bgcolor: "#16a34a" }
                  }}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Send Message"}
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* ================= CONTACT INFO ================= */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Box>
                <Typography fontWeight={700} color="#064e3b">
                  📍 Office Address
                </Typography>
                <Typography color="#475569">
                  Integrated Corporate Solutions <br />
                  Jhunjhunu, Rajasthan – India
                </Typography>
              </Box>

              <Box>
                <Typography fontWeight={700} color="#064e3b">
                  ✉ Email
                </Typography>
                <Typography color="#475569">
                  ecommerce@tamkorbiotec.com
                </Typography>
              </Box>

              <Box>
                <Typography fontWeight={700} color="#064e3b">
                  📞 Phone
                </Typography>
                <Typography color="#475569">
                  +91 92810 30822
                </Typography>
              </Box>

              <Box>
                <Typography fontWeight={700} color="#064e3b">
                  🛡 Certification
                </Typography>
                <Typography color="#475569">
                  FSSAI Reg No: <b>22219035000786</b><br />
                  Valid Till: <b>22-02-2030</b>
                </Typography>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
