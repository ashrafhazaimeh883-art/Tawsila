// 



import {
  Button,
  Container,
  Divider,
  Paper,
  Rating,
  TextField,
  Typography,
  Box
} from "@mui/material";

import Header from "../components/layout/Header";
import { useState } from "react";
import { useMessgaes } from "../Hooks/useMessages";

export default function Contact() {
  const { createMessage } = useMessgaes();

  const [newMessage, setNewMessage] = useState({
    name: "",
    email: "",
    message: "",
    rating: 0
  });

  const handleSendMessage = () => {
    createMessage(newMessage);

    setNewMessage({
      name: "",
      email: "",
      message: "",
      rating: 0
    });
  };

  return (
    <>
      <Header />

      <Box
        sx={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          py: 6,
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

            <Box textAlign="center" mb={3}>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="#1e293b"
                mb={1}
              >
                Contact Us
              </Typography>

              <Typography color="text.secondary">
                We'd love to hear from you. Send us your feedback!
              </Typography>

            </Box>

            <Divider sx={{ mb: 3 }}>
              <Typography color="primary" fontWeight="medium">
                Stay In Touch
              </Typography>
            </Divider>

            <Box  display="flex" flexDirection="column" gap={2.5}>

              <TextField
                label="Full Name"
                fullWidth
                required
                value={newMessage.name}
                onChange={(e) =>
                  setNewMessage({
                    ...newMessage,
                    name: e.target.value
                  })
                }
              />

              <TextField
                label="Email Address"
                type="email"
                fullWidth
                required
                value={newMessage.email}
                onChange={(e) =>
                  setNewMessage({
                    ...newMessage,
                    email: e.target.value
                  })
                }
              />

              <TextField
                label="Your Message"
                fullWidth
                required
                multiline
                minRows={4}
                value={newMessage.message}
                onChange={(e) =>
                  setNewMessage({
                    ...newMessage,
                    message: e.target.value
                  })
                }
              />

              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap={1}
                py={1}
              >
                <Typography fontWeight="medium" color="#334155">
                  Rate Your Experience
                </Typography>

                <Rating
                  value={newMessage.rating}
                  size="large"
                  onChange={(event, newValue) =>
                    setNewMessage({
                      ...newMessage,
                      rating: newValue ?? 0
                    })
                  }
                />
              </Box>

              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={handleSendMessage}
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
                Send Message
              </Button>

            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
}
