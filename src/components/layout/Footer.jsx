
import { Box, Button, Container, Divider, IconButton, Stack, Typography } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import EmailIcon from "@mui/icons-material/Email";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#ffffff",
        borderTop: "1px solid #e2e8f0",
        mt: "auto",
        pt: 5,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
            alignItems: "start",
            textAlign: "center",
          }}
        >
          {/* العمود الأول: الهوية والسوشال ميديا */}
          <Stack spacing={1} alignItems="center">
            <Typography
              variant="h4"
              fontWeight="bold"
              onClick={() => navigate("/")}
              sx={{
                color: "#1e3a24",
                cursor: "pointer",
                "&:hover": { color: "#2e7d32" },
              }}
            >
              Tawsila
            </Typography>
            <Typography variant="body2" color="text.secondary">
              your ride to campus shared
            </Typography>
            <Typography variant="body2" sx={{ color: "#2e7d32", fontWeight: 600 }}>
              توصيلة لطلاب الجامعات
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1, pt: 1 }}>
              <IconButton
                size="small"
                aria-label="Facebook"
                sx={{ color: "#1e3a24", "&:hover": { bgcolor: "#e8f5e9", color: "#2e7d32" } }}
              >
                <FacebookIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                aria-label="Instagram"
                sx={{ color: "#1e3a24", "&:hover": { bgcolor: "#e8f5e9", color: "#2e7d32" } }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                aria-label="LinkedIn"
                sx={{ color: "#1e3a24", "&:hover": { bgcolor: "#e8f5e9", color: "#2e7d32" } }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                aria-label="X"
                sx={{ color: "#1e3a24", "&:hover": { bgcolor: "#e8f5e9", color: "#2e7d32" } }}
              >
                <XIcon fontSize="small" />
              </IconButton>
            </Box>

          
          </Stack>

          {/* العمود الثاني: الروابط السريعة */}
          <Stack spacing={0.5} alignItems="center">
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1e3a24", mb: 0.5 }}>
              Quick Links
            </Typography>
            <Button
              onClick={() => navigate("/create-trip")}
              sx={{
                color: "#334155",
                fontWeight: 500,
                "&:hover": { color: "#2e7d32", bgcolor: "#f0fdf4" },
              }}
            >
              Create a Trip
            </Button>
            <Button
              onClick={() => navigate("/find-trip")}
              sx={{
                color: "#334155",
                fontWeight: 500,
                "&:hover": { color: "#2e7d32", bgcolor: "#f0fdf4" },
              }}
            >
              Search for a Trip
            </Button>
            <Button
              onClick={() => navigate("/contact")}
              sx={{
                color: "#334155",
                fontWeight: 500,
                "&:hover": { color: "#2e7d32", bgcolor: "#f0fdf4" },
              }}
            >
              Contact
            </Button>
          </Stack>

          {/* العمود الثالث: التواصل */}
          <Stack spacing={1} alignItems="center">
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1e3a24" }}>
              Get in Touch
            </Typography>
            <Box
              component="a"
              href="mailto:ashrafhazaimeh883@gmail.com"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                color: "#334155",
                textDecoration: "none",
                fontSize: "0.9rem",
                px: 1.5,
                py: 0.75,
                borderRadius: 2,
                "&:hover": {
                  color: "#2e7d32",
                  bgcolor: "#f0fdf4",
                },
              }}
            >
              <EmailIcon fontSize="small" sx={{ color: "#2e7d32" }} />
              <span>ashrafhazaimeh883@gmail.com</span>
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="body2" color="text.secondary" textAlign="center">
          © {new Date().getFullYear()} Tawsila. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}