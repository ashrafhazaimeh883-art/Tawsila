// 


import {
  Avatar,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Divider
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import Header from "../components/layout/Header";
import LockIcon from "@mui/icons-material/Lock";

export default function Login() {
  const navigate = useNavigate();

  const [UserData, setUserData] = useState({
    email: "",
    password: ""
  });

  const { login } = useAuth();

  const handleLogin = () => {
    login(UserData.email, UserData.password);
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
                <LockIcon sx={{ fontSize: 35 }} />
              </Avatar>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="#1e293b"
                textAlign="center"
              >
                Welcome Back
              </Typography>

              <Typography
                color="text.secondary"
                textAlign="center"
                mt={1}
              >
                Login to continue to Tawsila
              </Typography>

            </Box>

            <Divider sx={{ mb: 3 }}>
              <Typography color="primary" fontWeight="medium">
                Login
              </Typography>
            </Divider>

            <Box
              display="flex"
              flexDirection="column"
              gap={2.5}
            >

              <TextField
                label="Email Address"
                type="email"
                fullWidth
                required
                placeholder="you@example.com"
                value={UserData.email}
                onChange={(e) =>
                  setUserData({
                    ...UserData,
                    email: e.target.value
                  })
                }
              />

              <TextField
                label="Password"
                type="password"
                fullWidth
                required
                placeholder="Enter your password"
                value={UserData.password}
                onChange={(e) =>
                  setUserData({...UserData,password: e.target.value
                  })
                }
              />

              <Button
                variant="contained" fullWidth
                size="large" onClick={handleLogin}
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
                Login
              </Button>

              <Divider>
                <Typography color="text.secondary" fontSize="small">
                  Don't have an account?
                </Typography>
              </Divider>

              <Button
                variant="outlined"
                fullWidth
                size="large"
                onClick={() => navigate("/Register")}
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
                Create Account
              </Button>

            </Box>
          </Paper>

        </Container>
      </Box>
    </>
  );
}
