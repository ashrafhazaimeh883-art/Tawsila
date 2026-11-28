import { Box, Typography } from "@mui/material";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import { Link } from "react-router-dom";
import EmailIcon from '@mui/icons-material/Email';

 
export default function Footer() {
  

  return<>
  <Box sx ={{bgcolor:"MidnightBlue" ,display:"flex", flexWrap:"wrap", justifyContent:"space-around" ,textAlign:"center" ,color:"White"}}>
    <Box sx={{color:"White"}}>
      <Typography variant="h3">Tawsila</Typography>
      <Typography variant="body2">your ride to campus shared</Typography>
      <Typography variant="body2">توصيلة لطلاب الجامعات</Typography>
      <Box>
        <FacebookIcon />
        <InstagramIcon />
        <LinkedInIcon /> 
        <XIcon />
      </Box>
    </Box>
     <Box sx={{display:"flex", flexDirection:"column",}}>
     <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, color: "#ffffff", mb: 0.5 }}
          >
            Quick Links
          </Typography>
      <Link  to="/create-trip" sx={{}}>
            Create a Trip
          </Link>
      <Link to="/find-trip">Search for a Trip </Link>
      <Link to="/Contact">Contact</Link>
    </Box>

   
   <Box sx={{ textAlign: "center" }}>
  <Typography
    variant="subtitle1"
    sx={{ fontWeight: 700, color: "#ffffff", mb: 0.5 }}>
    Get in Touch
  </Typography>

  <Typography
    component="a"
    href="mailto:ashrafhazaimeh883@gmail.com"
    sx={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 0.75,
      color: "rgba(255, 255, 255, 0.85)",
      textDecoration: "none",
      fontSize: "0.9rem",
      "&:hover": {
        color: "#ffffff",
        textDecoration: "underline",
      },
    }}
  >
    <EmailIcon fontSize="small" />
    <span>ashrafhazaimeh883@gmail.com</span>
  </Typography>
</Box>

   

  </Box>
  <Box
        sx={{
          borderTop: "1px solid AliceBlue",
          textAlign: "center",
          bgcolor:"MidnightBlue"
        }}>
        <Typography
          variant="h5"
          sx={{ color: "rgba(255, 255, 255, 0.65)", }}
        >
          © {new Date().getFullYear()} Tawsila. All rights reserved.
        </Typography>
      </Box>
  
  
  </>
    
  
}