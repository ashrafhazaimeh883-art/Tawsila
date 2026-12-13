

import { Box, Typography, Paper, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
 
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
     <Box dir="rtl"  sx={{ p: { xs: 2, md: 3 } ,height:"100%",bgcolor:""}}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
       Admin Panel Control Unit
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        ملخص سريع لحالة المنصة والوصول المباشر لأقسام الإدارة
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
              bgcolor:"CadetBlue",
              color:"MintCream",
              p: 2.5,
              borderRadius: 2.5,
              border: "1px solid #e2e8f0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 1.5,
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
              sx={{ alignSelf: "flex-start", px: 0 }} >
           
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
          bgcolor:"MediumSpringGreen"
        }}>
      
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          إجراءات سريعة
        </Typography>
        <Stack direction={{ xs: "column", sm: "row"  }} spacing={1.5}>
          <Button
            variant="contained"
            disableElevation
            onClick={() => navigate("/admin/ManageUsers")}
            sx={{ bgcolor:"OrangeRed","&:hover":{
              bgcolor:"MidnightBlue",
              color:"White",
              transform:"scale(1.09)"
            }}}>
          
            إدارة المستخدمين
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate("/admin/ManageMessages")}
            sx={{"&:hover":{
              bgcolor:"MidnightBlue",
              color:"White",
               transform:"scale(1.09)"

            }}}>
          
            مراجعة الرسائل
          </Button>
        </Stack>
      </Paper>
    </Box>
  </>
}
