
import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Paper,
  Divider,
  InputAdornment,
  MenuItem,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FlagIcon from "@mui/icons-material/Flag";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useAuth } from "../Hooks/useAuth";

// أماكن محددة مسبقاً (تقدر تزيد أو تنقص منها)
const LOCATIONS = [
  "مجمع عمان",
  "دوار القبة",
  "الجامعة الأردنية",
  "جامعة اليرموك",
  "جامعة آل البيت ",
  "الجامعة الهاشمية",
  "الجامعة الألمانية الأردنية",
  "جامعة العلوم والتكنولوجيا",
  "إربد",
  "المفرق",
  "الزرقاء",
  "السلط",
  "عمان",

];

const CAR_TYPES = [
  "تويوتا",
  "هيونداي",
  "كيا",
  "نيسان",
  "هوندا",
  "مازدا",
  "شيفروليه",
  "أخرى",
];

const CAR_COLORS = [
  "أبيض",
  "أسود",
  "فضي",
  "رمادي",
  "أحمر",
  "أزرق",
  "أخضر",
  "أخرى",
];

const INITIAL_FORM = {
  from: "",
  to: "",
  date: "",
  time: "",
  carType: "",
  carColor: "",
  seats: "",
  price: "",
  notes: "",
};

function getSavedTrips() {
  const savedRaw = localStorage.getItem("trips");
  if (!savedRaw) return [];

  try {
    const parsed = JSON.parse(savedRaw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    bgcolor: "#f8fafc",
    transition: "all 0.2s ease",
    "&:hover": {
      bgcolor: "#ffffff",
    },
    "&.Mui-focused": {
      bgcolor: "#ffffff",
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "#2e7d32",
        borderWidth: 2,
      },
    },
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#2e7d32",
    fontWeight: 600,
  },
};

export default function CreateTrip() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [form, setForm] = useState(INITIAL_FORM);

  // تاريخ اليوم بصيغة YYYY-MM-DD حسب توقيت الجهاز
  const today = new Date().toLocaleDateString("en-CA");

  // حماية الصفحة: زائر ← login، غير سائق ← الرئيسية
  if (!currentUser) return <Navigate to="/login" replace />;
  // if (currentUser.role !== "driver") return <Navigate to="/" replace />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    // لو غيّر "من" وصار نفس "إلى"، نفرّغ "إلى"
    if (name === "from" && value === form.to) {
      setForm({ ...form, from: value, to: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.from === form.to) {
      toast.error("نقطة الانطلاق والوجهة لازم تكون مختلفة");
      return;
    }

    // منع التاريخ والوقت السابقين
    const tripDateTime = new Date(`${form.date}T${form.time}`);
    if (Number.isNaN(tripDateTime.getTime()) || tripDateTime <= new Date()) {
      toast.error("اختر تاريخ ووقت بالمستقبل");
      return;
    }

    const seats = Number(form.seats);
    if (!Number.isInteger(seats) || seats < 1 || seats > 8) {
      toast.error("عدد المقاعد لازم يكون من 1 إلى 8");
      return;
    }

    const price = Number(form.price);
    if (!(price > 0)) {
      toast.error("السعر لازم يكون أكبر من صفر");
      return;
    }

    const trip = {
      id: Date.now(),
      driverId: currentUser.id,
      driverName: currentUser.name,
      from: form.from,
      to: form.to,
      date: form.date,
      time: form.time,
      carType: form.carType,
      carColor: form.carColor,
      car: `${form.carType} - ${form.carColor}`,
      seats,
      availableSeats: seats,
      price,
      notes: form.notes.trim(),
      status: "pending", // الأدمن بيقبلها لاحقاً
    };

    const existingTrips = getSavedTrips();
    localStorage.setItem("trips", JSON.stringify([trip, ...existingTrips]));
    toast.success("تم نشر الرحلة بنجاح");
    navigate("/find-trip");
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f4f6f8" }} dir="rtl">
      <Header />

      <Container maxWidth="md" sx={{ my: 5, flex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            boxShadow: "0 12px 32px rgba(30, 58, 36, 0.07)",
            bgcolor: "#ffffff",
            overflow: "hidden",
          }}
        >
          {/* شريط علوي متناسق مع هوية الموقع */}
          <Box sx={{ height: 6, bgcolor: "#1e3a24" }} />

          <Box sx={{ p: { xs: 3, sm: 5 } }}>
            {/* رأس الصفحة */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  bgcolor: "#e8f5e9",
                  border: "1px solid #c8e6c9",
                  color: "#1e3a24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <DirectionsCarIcon fontSize="large" />
              </Box>
              <Typography variant="h4" fontWeight="bold" sx={{ color: "#1a2e22", mb: 1 }}>
                عرض رحلة جديدة
              </Typography>
              <Typography variant="body1" color="text.secondary">
                املأ تفاصيل رحلتك بدقة لمشاركتها مع الطلاب على نفس المسار
              </Typography>
            </Box>

            <Divider sx={{ mb: 4, borderColor: "#edf2f7" }} />

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}
            >
              {/* المسار */}
              <Box
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: 3,
                  bgcolor: "#fafcfb",
                  border: "1px solid #e6eee8",
                }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  sx={{ color: "#1e3a24", mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                >
                  <LocationOnIcon fontSize="small" sx={{ color: "#2e7d32" }} /> مسار الرحلة
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  <TextField
                    select
                    name="from"
                    label="من أين تنطلق؟"
                    value={form.from}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={fieldSx}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon color="success" />
                        </InputAdornment>
                      ),
                    }}
                  >
                    {LOCATIONS.map((place) => (
                      <MenuItem key={place} value={place}>
                        {place}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    select
                    name="to"
                    label="إلى أين تتجه؟"
                    value={form.to}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={fieldSx}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <FlagIcon color="error" />
                        </InputAdornment>
                      ),
                    }}
                  >
                    {LOCATIONS.filter((place) => place !== form.from).map((place) => (
                      <MenuItem key={place} value={place}>
                        {place}
                      </MenuItem>
                    ))}
                  </TextField>
                </Box>
              </Box>

              {/* الموعد */}
              <Box
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: 3,
                  bgcolor: "#fafcfb",
                  border: "1px solid #e6eee8",
                }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  sx={{ color: "#1e3a24", mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                >
                  <EventAvailableIcon fontSize="small" sx={{ color: "#2e7d32" }} /> موعد الانطلاق
                </Typography>
                <Box sx={{ display: "flex", gap: 2.5, flexDirection: { xs: "column", sm: "row" } }}>
                  <TextField
                    name="date"
                    type="date"
                    label="تاريخ الرحلة"
                    value={form.date}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={fieldSx}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{ min: today }}
                  />
                  <TextField
                    name="time"
                    type="time"
                    label="وقت الرحلة"
                    value={form.time}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={fieldSx}
                    InputLabelProps={{ shrink: true }}
                  />
                </Box>
              </Box>

              {/* السيارة والمقاعد */}
              <Box
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: 3,
                  bgcolor: "#fafcfb",
                  border: "1px solid #e6eee8",
                }}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  sx={{ color: "#1e3a24", mb: 2, display: "flex", alignItems: "center", gap: 1 }}
                >
                  <DirectionsCarIcon fontSize="small" sx={{ color: "#2e7d32" }} /> تفاصيل السيارة والمقاعد
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  <Box sx={{ display: "flex", gap: 2.5, flexDirection: { xs: "column", sm: "row" } }}>
                    <TextField
                      select
                      name="carType"
                      label="نوع السيارة"
                      value={form.carType}
                      onChange={handleChange}
                      fullWidth
                      required
                      sx={fieldSx}
                    >
                      {CAR_TYPES.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      select
                      name="carColor"
                      label="لون السيارة"
                      value={form.carColor}
                      onChange={handleChange}
                      fullWidth
                      required
                      sx={fieldSx}
                    >
                      {CAR_COLORS.map((color) => (
                        <MenuItem key={color} value={color}>
                          {color}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>

                  <Box sx={{ display: "flex", gap: 2.5, flexDirection: { xs: "column", sm: "row" } }}>
                    <TextField
                      name="seats"
                      type="number"
                      label="عدد المقاعد المتاحة"
                      placeholder="1 - 8"
                      value={form.seats}
                      onChange={handleChange}
                      fullWidth
                      required
                      sx={fieldSx}
                      inputProps={{ min: 1, max: 8 }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AirlineSeatReclineNormalIcon sx={{ color: "#2e7d32" }} />
                          </InputAdornment>
                        ),
                      }}
                    />

                    <TextField
                      name="price"
                      type="number"
                      label="سعر المقعد الواحد"
                      placeholder="0.00"
                      value={form.price}
                      onChange={handleChange}
                      fullWidth
                      required
                      sx={fieldSx}
                      inputProps={{ min: 0.25, step: 0.25 }}
                      InputProps={{
                        endAdornment: <InputAdornment position="end">دينار</InputAdornment>,
                      }}
                    />
                  </Box>

                  <TextField
                    name="notes"
                    label="ملاحظات إضافية (اختياري)"
                    placeholder="مثال: ممنوع التدخين، الانطلاق على الموعد تماماً..."
                    value={form.notes}
                    onChange={handleChange}
                    fullWidth
                    multiline
                    rows={3}
                    sx={fieldSx}
                  />
                </Box>
              </Box>

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  mt: 1,
                  py: 1.6,
                  borderRadius: 3,
                  fontSize: "1.08rem",
                  fontWeight: "bold",
                  bgcolor: "#2e7d32",
                  boxShadow: "0 6px 16px rgba(46, 125, 50, 0.28)",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#1e3a24",
                    transform: "translateY(-1px)",
                    boxShadow: "0 8px 20px rgba(30, 58, 36, 0.35)",
                  },
                }}
              >
                نشر الرحلة الآن
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>

      <Footer />
    </Box>
  );
}