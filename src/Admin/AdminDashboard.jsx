

import { Box, Typography, Paper, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
     import HomeIcon from '@mui/icons-material/Home';
 
export default function AdminDashboard() {
  const navigate = useNavigate();

   const tripsCount = JSON.parse(localStorage.getItem("trips"))?.length || 0;
  const messagesCount = JSON.parse(localStorage.getItem("messages"))?.length || 0;
  const usersCount = JSON.parse(localStorage.getItem("users"))?.length || 0;

  const stats = [
    { label: "إجمالي المستخدمين", value: usersCount, path: "/admin/users" },
    { label: "الرحلات المنشورة", value: tripsCount, path: "/find-trip" },
    { label: "الرسائل الواردة", value: messagesCount, path: "/admin/messages" },
  ];

  return <>
     <Box dir="rtl"  sx={{ p: { xs: 2, md: 3 } ,height:"100%",
     bgcolor: "#f1f5f9",  }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5,color:"Black" }}>
      Admin Panel Control Unit <HomeIcon color="primary" sx={{ fontSize: { xs: 26, sm: 32 } }}/>
      </Typography>
     
       
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 2.5,
          mb: 4,
          }}>    

        {stats.map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
              
              bgcolor:"DarkSlateGrey",
              color:"MintCream",
              p: 2.5,
              borderRadius: 2.5,
              border: "1px solid #e2e8f0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 1.5,
              "&:hover":{
               transform:"Scale(1.09)",
              }
            }}>
          
            <Typography  variant="body2" color="text.secondary">
              {item.label}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#0f172a" }}>
              {item.value}
            </Typography>
            <Button
              size="small"
              variant="text"
              onClick={() => navigate(item.path)}
              sx={{ alignSelf: "flex-start", px: 0 ,fontSize:15,color:"White" }} >
           
              عرض التفاصيل ←
            </Button>
          </Paper>
        ))}
      </Box>

       <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 2.5,
          border: "1px solid #e2e8f0",
           bgcolor: "#1B2531",
        }}>
      
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 ,color:"White"}}>
          إجراءات سريعة
        </Typography>
        <Stack direction={{ xs: "column", sm: "row"  }} sx={{display:"flex",gap:2}} spacing={1.5}>
          <Button
            variant="contained"
            disableElevation
            onClick={() => navigate("/admin/ManageUsers")}
            sx={{ bgcolor:"OrangeRed","&:hover":{
              bgcolor:"White",
              color:"Black",
              transform:"scale(1.09)"
            }}}>
          
            إدارة المستخدمين
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate("/admin/ManageMessages")}
            sx={{"&:hover":{
             bgcolor:"White",
              color:"Black",
               transform:"scale(1.09)"

            }}}>
          
            مراجعة الرسائل
          </Button>
        </Stack>
      </Paper>
    </Box>
  </>
}
