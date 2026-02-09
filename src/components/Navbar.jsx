import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Menu,
  MenuItem
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import { useState } from "react";

export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <>
      {/* 🔹 TOP INFO BAR */}
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#1f2937",
          height: 36,
          justifyContent: "center"
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            px: 3,
            minHeight: 36,
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <Box display="flex" gap={3} alignItems="center">
            <Typography variant="caption" display="flex" gap={1}>
              <EmailIcon sx={{ fontSize: 14 }} />
              ecommerce@tamkorbiotec.com
            </Typography>
            <Typography variant="caption" display="flex" gap={1}>
              <PhoneIcon sx={{ fontSize: 14 }} />
              +91 92810 30822
            </Typography>
          </Box>

          {/* <Typography variant="caption">INR ▾</Typography> */}
        </Toolbar>
      </AppBar>

      {/* 🔹 MAIN NAVBAR */}
      <AppBar
        position="fixed"
        color="inherit"
        elevation={1}
        sx={{ top: 36 }}
      >
        <Toolbar
          disableGutters
          sx={{
            px: 3,
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          {/* Logo */}
          <Typography
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              fontWeight: "bold",
              color: "#166534",
              fontSize: 20
            }}
          >
            TAMKOR BIOTEC
          </Typography>

          {/* Menu */}
          <Box display="flex" gap={4} alignItems="center">
            <Link className="nav-link" to="/home">Home</Link>

            <Box
              display="flex"
              alignItems="center"
              sx={{ cursor: "pointer" }}
              onClick={(e) => setAnchorEl(e.currentTarget)}
            >
              <Typography className="nav-link">Products</Typography>
              <ArrowDropDownIcon />
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              <MenuItem component={Link} to="/products">
                Spirulina Powder
              </MenuItem>
              <MenuItem component={Link} to="/products">
                Flavoured Spirulina
              </MenuItem>
            </Menu>

            <Link className="nav-link" to="/about">About Us</Link>
            <Link className="nav-link" to="/contact">Contact</Link>
          </Box>

          {/* Icons */}
          {/* <Box>
            <IconButton><SearchIcon /></IconButton>
            <IconButton><AccountCircleIcon /></IconButton>
            <IconButton><ShoppingCartIcon /></IconButton>
          </Box> */}
        </Toolbar>
      </AppBar>

      {/* Spacer so content doesn't go under navbar */}
      <Box sx={{ height: 36 + 64 }} />
    </>
  );
}
