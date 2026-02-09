import React from "react";
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";

const proteinComparison = [
  { food: "Spirulina Powder", protein: "65%" },
  { food: "Whole dried egg", protein: "47%" },
  { food: "Beer yeast", protein: "45%" },
  { food: "Skimmed milk powder", protein: "37%" },
  { food: "Whole soya bean flour", protein: "36%" },
  { food: "Parmesan cheese", protein: "36%" }
];

export default function Comparison() {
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
          Protein Comparison
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            mb: 5,
            color: "#475569",
            maxWidth: 720
          }}
        >
          Spirulina contains one of the highest protein concentrations among
          natural food sources, making it a superior plant-based protein.
        </Typography>

        {/* Table */}
        <TableContainer
          component={Paper}
          elevation={3}
          sx={{
            borderRadius: 3,
            overflow: "hidden"
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#0f172a" }}>
                <TableCell
                  sx={{
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1rem"
                  }}
                >
                  Food Source
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "1rem"
                  }}
                >
                  Protein (%)
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {proteinComparison.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{
                    bgcolor: index % 2 === 0 ? "#f8fafc" : "#ffffff",
                    "&:hover": {
                      bgcolor: "#ecfeee"
                    }
                  }}
                >
                  <TableCell sx={{ fontWeight: 600 }}>
                    {row.food}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                      color:
                        row.food === "Spirulina Powder"
                          ? "#16a34a"
                          : "#334155"
                    }}
                  >
                    {row.protein}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Highlight Note */}
        <Paper
          elevation={1}
          sx={{
            mt: 4,
            p: 3,
            borderLeft: "6px solid #22c55e",
            bgcolor: "#f8fafc",
            borderRadius: 2
          }}
        >
          <Typography sx={{ fontWeight: 600, color: "#0f172a" }}>
            Why Spirulina Stands Out
          </Typography>
          <Typography sx={{ mt: 1, color: "#334155" }}>
            With approximately <b>65% protein</b>, Spirulina offers significantly
            higher protein content than traditional animal and plant-based food
            sources, along with essential amino acids and antioxidants.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
