import { Box,  Button,Divider,Typography } from "@mui/material";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import { useNavigate } from "react-router-dom";
import EmailIcon from '@mui/icons-material/Email';

 
export default function Footer() {
  const navigate=useNavigate()

  return<>
  <Box sx ={{ display:"flex", flexWrap:"wrap", justifyContent:"space-around" ,textAlign:"center" ,bgcolor:"#FAFAFA",}}>
    <Box sx={{color:"DarkBlue"}}>
      <Typography variant="h3" onClick={() => navigate("/")}>Tawsila</Typography>
      <Typography variant="body2">your ride to campus shared</Typography>
      <Typography variant="body2">توصيلة لطلاب الجامعات</Typography>
      <Box>
        <FacebookIcon />
        <InstagramIcon /> 
        <LinkedInIcon /> 
        <XIcon />
      </Box>
    </Box>
     <Box sx={{display:"flex", flexDirection:"column" ,color:"DarkBlue",  textDecoration: "none" ,}}>
     <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, color: "DarkBlue", mb: 0.5 }}>
            Quick Links
          </Typography>
       <Button sx={{"&:hover":{transform:"scale(1.08)",color:"CornflowerBlue",textDecoration: "underline",}}} onClick={()=> navigate("/create-trip")}>Create a Trip </Button>
      <Button  sx={{"&:hover":{transform:"scale(1.08)",color:"CornflowerBlue",textDecoration: "underline",}}} onClick={()=> navigate("/find-trip")}>Search for a Trip </Button>
      <Button  sx={{"&:hover":{transform:"scale(1.08)",color:"CornflowerBlue",textDecoration: "underline",}}} onClick={() => navigate("/Contact")}>Contact</Button>
    </Box>

   
   <Box sx={{ textAlign: "center",color:"DarkBlue",alignContent:"center"}}>
  <Typography
    variant="subtitle1"
    sx={{ fontWeight: 700, mb: 0.5 }}>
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
      color:"DarkBlue",
      textDecoration: "none",
      fontSize: "0.9rem",
      "&:hover": {
       
        textDecoration: "underline",
      },
    }}
  >
    <EmailIcon fontSize="small" />
    <span>ashrafhazaimeh883@gmail.com</span>
  </Typography>
</Box>
  </Box>
<Divider />
  <Box
        sx={{
          
          textAlign: "center",
           bgcolor:"#FAFAFA",
           color:"DarkBlue"
        }}>
        <Typography
          variant="h5"
          
        >
          © {new Date().getFullYear()} Tawsila. All rights reserved.
        </Typography>
      </Box>
  
  
  </>
    
  
}
