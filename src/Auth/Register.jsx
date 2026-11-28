//  import { Paper, Container, Typography, Divider, TextField, Box, Button, Avatar,} from "@mui/material";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../Hooks/useAuth";
// import Header from "../components/layout/Header";
// import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';

//  export default function Register(){
//     const [FromData,setFromData] =useState({
//         name:"",
//         email:"",
//         password:"",
//         confirmPassword:""
//     })
//     console.log(FromData)

//     const {register} =useAuth();
//     const handleSubmit=() =>{
//         register(FromData)
//     }


//     const navigate =useNavigate()
//     return <>
//     <Header />
//     <Container sx={{my:"auto",marginTop:5}}>
//         <Paper sx={{bgcolor:"Black" }}>
//         <Typography sx={{color:"white"}} variant="h3">
//            <Avatar sx={{bgcolor:"green"}}><PersonAddAltIcon /></Avatar> Create Your Account
//         </Typography>
//         <Typography sx={{color:"white"}}>Get ready for your trip</Typography>
//         <Box sx={{display:"flex", flexDirection:"column", gap:2, padding:3}}>
//         <TextField sx={{bgcolor:"white"}}  label="Name" required onChange={(e) => setFromData({...FromData,name:e.target.value})} placeholder="please enter your name"/>
//         <TextField sx={{bgcolor:"white"}}  label="Enter Your Emial" required type="email" onChange={(e) => setFromData({...FromData,email:e.target.value})} placeholder="you@example.com"/>
//         <TextField sx={{bgcolor:"white"}} label="Enter Your Password" required type="password" onChange={(e) => setFromData({...FromData,password:e.target.value})} placeholder="enter your password"/>
//         <TextField sx={{bgcolor:"white"}}  label="Enter Your Confirm Password" required type="password" onChange={(e) => setFromData({...FromData,confirmPassword:e.target.value})} placeholder="confirm your password"/>
//         <Button sx={{bgcolor:"green"}} variant="contained" onClick={handleSubmit}>Create</Button>
//         <Divider>you have account</Divider>
//         <Button variant="outlined" onClick={() => navigate("/Login")}>Login</Button>
//         </Box>
//         </Paper>
//     </Container>
    
    
    
//     </>
// }


import {
  Paper,
  Container,
  Typography,
  Divider,
  TextField,
  Box,
  Button,
  Avatar
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import Header from "../components/layout/Header";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";

export default function Register() {
  const [FromData, setFromData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = () => {
    register(FromData);
  };

  return (
    <>
      <Header />

      <Box
        sx={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          py: 5,
          background: "linear-gradient(135deg, #eef2ff, #f8fafc)"
        }}
      >
        <Container maxWidth="sm">

          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              boxShadow: "0 15px 45px rgba(0,0,0,0.07)"
            }}
          >

            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              mb={3}
            >
              <Avatar
                sx={{
                  width: 65,
                  height: 65,
                  bgcolor: "#4f46e5",
                  mb: 2
                }}
              >
                <PersonAddAltIcon sx={{ fontSize: 35 }} />
              </Avatar>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="#1e293b"
                textAlign="center"
              >
                Create Your Account
              </Typography>

              <Typography
                color="text.secondary"
                textAlign="center"
                mt={1}
              >
                Get ready for your next trip!
              </Typography>
            </Box>

            <Divider sx={{ mb: 3 }}>
              <Typography color="primary" fontWeight="medium">
                Join Us
              </Typography>
            </Divider>

            <Box display="flex" flexDirection="column" gap={2.5}>

              <TextField
                label="Full Name"
                fullWidth
                required
                placeholder="Please enter your name"
                value={FromData.name}
                onChange={(e) =>
                  setFromData({
                    ...FromData,
                    name: e.target.value
                  })
                }
              />

              <TextField
                label="Email Address"
                fullWidth
                required
                type="email"
                placeholder="you@example.com"
                value={FromData.email}
                onChange={(e) =>
                  setFromData({
                    ...FromData,
                    email: e.target.value
                  })
                }
              />

              <TextField
                label="Password"
                fullWidth
                required
                type="password"
                placeholder="Enter your password"
                value={FromData.password}
                onChange={(e) =>
                  setFromData({
                    ...FromData,
                    password: e.target.value
                  })
                }
              />

              <TextField
                label="Confirm Password"
                fullWidth
                required
                type="password"
                placeholder="Confirm your password"
                value={FromData.confirmPassword}
                onChange={(e) =>
                  setFromData({
                    ...FromData,
                    confirmPassword: e.target.value
                  })
                }
              />

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleSubmit}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: "bold",
                  fontSize: "16px",
                  textTransform: "none",
                  background: "linear-gradient(90deg, #4f46e5, #6366f1)",
                  boxShadow: "none",
                  "&:hover": {
                    background: "linear-gradient(90deg, #4338ca, #4f46e5)",
                    boxShadow: "0 5px 15px rgba(79,70,229,0.25)"
                  }
                }}
              >
                Create Account
              </Button>

              <Divider>
                <Typography color="text.secondary" fontSize="small">
                  Already have an account?
                </Typography>
              </Divider>

              <Button
                variant="outlined"
                fullWidth
                size="large"
                onClick={() => navigate("/Login")}
                sx={{
                  py: 1.3,
                  borderRadius: 2,
                  fontWeight: "bold",
                  textTransform: "none",
                  borderColor: "#4f46e5",
                  color: "#4f46e5",
                  "&:hover": {
                    borderColor: "#4338ca",
                    backgroundColor: "#eef2ff"
                  }
                }}
              >
                Login
              </Button>

            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
}
