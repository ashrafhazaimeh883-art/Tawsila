
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Paper,
  Divider,
  InputAdornment,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FlagIcon from "@mui/icons-material/Flag";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import Header from "../components/layout/Header";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Footer from "../components/layout/Footer";

export default function CreateaTrip() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const trip = {
      id: Date.now(),
      from: formData.get("from"),
      to: formData.get("to"),
      date: formData.get("date"),
      time: formData.get("time"),
      car: formData.get("car"),
      seats: formData.get("seats"),
      price: formData.get("price"),
      notes: formData.get("notes"),
    };

    const existingTrips = JSON.parse(localStorage.getItem("trips")) || [];
    localStorage.setItem("trips", JSON.stringify([trip, ...existingTrips]));
    toast.success("تم نشر الرحلة بنجاح");
    navigate("/find-trip");
  };

  return <>

  

  
    
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh", pb: 6 }} dir="rtl">
          <Header />
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
            bgcolor: "#ffffff",
          }}
        >
          
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                bgcolor: "#e8f5e9",
                color: "#2e7d32",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <DirectionsCarIcon fontSize="large" />
            </Box>
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ color: "#1a202c", mb: 1 }}
            >
              عرض رحلة جديدة
            </Typography>
            <Typography variant="body1" color="text.secondary">
              املأ تفاصيل رحلتك بدقة لمشاركتها مع الطلاب على نفس المسار
            </Typography>
          </Box>

          <Divider sx={{ mb: 4 }} />

           {/* محتوى الفورم */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
           { /* المسار */}
            <Box>
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                sx={{ color: "#2e7d32", mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <LocationOnIcon fontSize="small" /> مسار الرحلة
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <TextField
                  name="from"
                  label="من أين تنطلق؟"
                  placeholder="مثال: إربد - مجمع عمان الجديد"
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnIcon color="success" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  name="to"
                  label="إلى أين تتجه؟"
                  placeholder="مثال: البوابة الشمالية للجامعة"
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FlagIcon color="error" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Box>

            <Divider />

             <Box>
              <Typography
                variant="subtitle1" fontWeight="bold"
                sx={{ color: "#2e7d32", mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <EventAvailableIcon fontSize="small" /> موعد الانطلاق
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  gap: 2.5,
                  flexDirection: { xs: "column", sm: "row" },
                }}
              >
                <TextField
                  name="date"
                  type="date"
                  label="تاريخ الرحلة"
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  name="time"
                  type="time"
                  label="وقت الرحلة"
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
            </Box>

            <Divider />

             <Box>
              <Typography
                variant="subtitle1"
                fontWeight="bold"
                sx={{ color: "#2e7d32", mb: 2, display: "flex", alignItems: "center", gap: 1 }}
              >
                <DirectionsCarIcon fontSize="small" /> تفاصيل السيارة والمقاعد
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <Box
                  sx={{
                    display: "flex",
                    gap: 2.5,
                    flexDirection: { xs: "column", sm: "row" },
                  }}
                >
                  <TextField
                    name="car"
                    label="نوع السيارة ولونها"
                    placeholder="مثال: هيونداي أفانتي - فضي"
                    fullWidth
                    required
                  />
                  <TextField
                    name="seats"
                    type="number"
                    label="عدد المقاعد المتاحة"
                    placeholder="1 - 4"
                    fullWidth
                    required
                    inputProps={{ min: 1, max: 6 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AirlineSeatReclineNormalIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>

                <TextField
                  name="price"
                  type="number"
                  label="سعر المقعد الواحد"
                  placeholder="0.00"
                  fullWidth
                  required
                  inputProps={{ min: 0, step: 0.25 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">دينار</InputAdornment>
                    ),
                  }}
                />

                <TextField
                  name="notes"
                  label="ملاحظات إضافية (اختياري)"
                  placeholder="مثال: ممنوع التدخين، الانطلاق على الموعد تماماً..."
                  fullWidth
                  multiline
                  rows={3}
                />
              </Box>
            </Box>

             <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{
                mt: 2,
                py: 1.5,
                borderRadius: 2.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                bgcolor: "#2e7d32",
                boxShadow: "0 4px 14px rgba(46, 125, 50, 0.35)",
                "&:hover": {
                  bgcolor: "#1b5e20",
                  boxShadow: "0 6px 20px rgba(46, 125, 50, 0.45)",
                },
              }}
            >
              نشر الرحلة الآن
            </Button>
          </Box>
        </Paper>
      </Container>
           

      </Box>
      <Footer />
      
       
      
     
   
  </>
}
