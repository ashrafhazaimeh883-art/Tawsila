// import { useState } from "react"
// import { Box, Typography, Container, TextField, Button, Paper, Divider } from "@mui/material"
// import DirectionsCarIcon from "@mui/icons-material/DirectionsCar"
// import EventAvailableIcon from "@mui/icons-material/EventAvailable"
// import LocationOnIcon from "@mui/icons-material/LocationOn"
// import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal"
// import Header from "../components/layout/Header"
// import Footer from "../components/layout/Footer"
// import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
// import BookmarkTwoToneIcon from '@mui/icons-material/BookmarkTwoTone';




// export default function FindaTrip() {
//   const [trips] = useState(() => JSON.parse(localStorage.getItem("trips")) || [])
//   const [search, setSearch] = useState({ from: "", to: "", date: "", time: "" })
//   const [filteredTrips, setFilteredTrips] = useState(trips)

//   const handleSearch = (event) => {
//     event.preventDefault()
//     const results = trips.filter((trip) => {
//       const matchesFrom = !search.from || trip.from?.toLowerCase().includes(search.from.toLowerCase())
//       const matchesTo = !search.to || trip.to?.toLowerCase().includes(search.to.toLowerCase())
//       const matchesDate = !search.date || trip.date === search.date
//       const matchesTime = !search.time || trip.time === search.time
//       return matchesFrom && matchesTo && matchesDate && matchesTime
//     })
//     setFilteredTrips(results)
//   }

//   return (
//     <>
//       <Header />
//       <Box sx={{ bgcolor: "#f4f6f8", color: "DarkGreen", minHeight: "70vh", py: 4 }} dir="rtl">
//         <Container maxWidth="md">
//           <Typography variant="h4" textAlign="center" fontWeight="bold" sx={{ mb: 1 }}>ابحث عن رحلة</Typography>
//           <Typography textAlign="center" sx={{ mb: 3 }}>ابحث عن رحلات من منطقتك إلى الجامعة</Typography>

//           <Box component="form" onSubmit={handleSearch} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" }, gap: 2, p: 3, bgcolor: "#1e3a24", borderRadius: 4 }}>
//             <TextField value={search.from} onChange={(event) => setSearch({ ...search, from: event.target.value })} sx={{ bgcolor: "white", borderRadius: 2 }} label="منطقة الانطلاق" placeholder="أدخل موقعك" />
//             <TextField value={search.to} onChange={(event) => setSearch({ ...search, to: event.target.value })} sx={{ bgcolor: "white", borderRadius: 2 }} label="الجامعة" placeholder="أدخل وجهتك" />
//             <TextField value={search.date} onChange={(event) => setSearch({ ...search, date: event.target.value })} type="date" sx={{ bgcolor: "white", borderRadius: 2 }} label="التاريخ" InputLabelProps={{ shrink: true }} />
//             <TextField value={search.time} onChange={(event) => setSearch({ ...search, time: event.target.value })} type="time" sx={{ bgcolor: "white", borderRadius: 2 }} label="الوقت" InputLabelProps={{ shrink: true }} />
//             <Box sx={{ display: "flex", gridColumn: { xs: "1", sm: "1 / 3" } }}>
//               <Button type="submit" sx={{ bgcolor: "green", color: "white", width: "100%" }} variant="contained">بحث</Button>
//             </Box>
//           </Box>

//           <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
//             {filteredTrips.length === 0 ? (
//               <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
//                 <Typography color="text.secondary">لا توجد رحلات مطابقة لبحثك</Typography>
//               </Paper>
//             ) : filteredTrips.map((trip) => (
//               <Paper key={trip.id} elevation={0} sx={{ p: { xs: 2.5, sm: 3  }, border: "1px solid", borderColor: "divider", borderRadius: 3 ,bgcolor:"DarkSeaGreen"}}>
//                 <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 2, flexWrap: "wrap" }}>
//                   <Box>
//                     <Typography variant="h6" fontWeight="bold" color="#1b5e20">
//                       <LocationOnIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />
//                       {trip.from} ← {trip.to}
//                     </Typography>
//                     <Typography sx={{ mt: 1 }}>
//                       <EventAvailableIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />
//                       {trip.date} - {trip.time}
//                     </Typography>
//                   </Box>
//                   <Typography variant="h6" fontWeight="bold" color="#2e7d32">{trip.price} دينار</Typography>
//                 </Box>
//                 <Divider sx={{ my: 2 }} />
//                 <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
//                   <Typography><DirectionsCarIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />{trip.car}</Typography>
//                   <Typography><AirlineSeatReclineNormalIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />المقاعد المتاحة: {trip.seats}</Typography>
//                 </Box>
//                 {trip.notes && <Typography sx={{ mt: 2 }} color="text.secondary">{trip.notes}</Typography>}
//                 <Box sx={{display:"flex", flexWrap:"wrap", gap:2 ,justifyContent:"space-around" ,marginTop:"5px"}}>
//                    <Button sx={{bgcolor:"White", color:"black" ,"&:hover": {
//                              backgroundColor: "#115e59",
//                              color: "#ffffff",}}}
//                              variant="contained">حجز مقعد</Button>
//                    <Button sx={{bgcolor:"White", color:"black" ,"&:hover": {
//                              backgroundColor: "#115e59",
//                              color: "#ffffff",}}} variant="contained"><BookmarkTwoToneIcon fontSize="medium" /></Button>

//                    <Button sx={{bgcolor:"White", color:"black" ,"&:hover": {
//                              backgroundColor: "#115e59",
//                              color: "#ffffff",}}} variant="contained"><ShareOutlinedIcon fontSize="small" />Share</Button>

//                 </Box>
               
//               </Paper>
//             ))}
//           </Box>
//         </Container>
//       </Box>
//       <Footer />
//     </>
//   )
// }
import { useState } from "react";
import {
  Box,
  Typography,
  Container,
  TextField,
  Button,
  Paper,
  Divider,
  Card,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  Tooltip,
  Avatar,
  Stack,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FlagIcon from "@mui/icons-material/Flag";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import PersonIcon from "@mui/icons-material/Person";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import toast from "react-hot-toast";

export default function FindaTrip() {
  const [trips] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("trips"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState({ from: "", to: "", date: "", time: "" });
  const [filteredTrips, setFilteredTrips] = useState(trips);
  const [savedIds, setSavedIds] = useState([]);

  const handleSearch = (event) => {
    event.preventDefault();
    const results = trips.filter((trip) => {
      const matchesFrom =
        !search.from || trip.from?.toLowerCase().includes(search.from.toLowerCase());
      const matchesTo =
        !search.to || trip.to?.toLowerCase().includes(search.to.toLowerCase());
      const matchesDate = !search.date || trip.date === search.date;
      const matchesTime = !search.time || trip.time === search.time;
      return matchesFrom && matchesTo && matchesDate && matchesTime;
    });
    setFilteredTrips(results);
  };

  const handleReset = () => {
    setSearch({ from: "", to: "", date: "", time: "" });
    setFilteredTrips(trips);
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShare = (trip) => {
    const text = `رحلة من ${trip.from} إلى ${trip.to} بتاريخ ${trip.date} الساعة ${trip.time} - السعر: ${trip.price} دينار`;
    navigator.clipboard?.writeText(text);
    toast.success("تم نسخ تفاصيل الرحلة للمشاركة");
  };

  return (
    <>
      <Header />
      <Box sx={{ bgcolor: "#f4f6f8", minHeight: "80vh", py: 5 }} dir="rtl">
        <Container maxWidth="md">
          {/* العنوان */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" fontWeight="bold" sx={{ color: "#1a2e22", mb: 1 }}>
              ابحث عن رحلة
            </Typography>
            <Typography variant="body1" color="text.secondary">
              تصفّح الرحلات المتاحة من منطقتك إلى الجامعة واحجز مقعدك بسهولة
            </Typography>
          </Box>

          {/* صندوق البحث */}
          <Paper
            component="form"
            onSubmit={handleSearch}
            elevation={0}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
              gap: 2,
              p: { xs: 2.5, sm: 3.5 },
              bgcolor: "#1e3a24",
              borderRadius: 4,
              boxShadow: "0 10px 25px rgba(30, 58, 36, 0.18)",
            }}
          >
            <TextField
              value={search.from}
              onChange={(event) => setSearch({ ...search, from: event.target.value })}
              sx={{ bgcolor: "white", borderRadius: 2 }}
              label="منطقة الانطلاق"
              placeholder="مثال: مجمع عمان"
              size="small"
            />
            <TextField
              value={search.to}
              onChange={(event) => setSearch({ ...search, to: event.target.value })}
              sx={{ bgcolor: "white", borderRadius: 2 }}
              label="الجامعة / الوجهة"
              placeholder="مثال: الجامعة الأردنية"
              size="small"
            />
            <TextField
              value={search.date}
              onChange={(event) => setSearch({ ...search, date: event.target.value })}
              type="date"
              sx={{ bgcolor: "white", borderRadius: 2 }}
              label="التاريخ"
              InputLabelProps={{ shrink: true }}
              size="small"
            />
            <TextField
              value={search.time}
              onChange={(event) => setSearch({ ...search, time: event.target.value })}
              type="time"
              sx={{ bgcolor: "white", borderRadius: 2 }}
              label="الوقت"
              InputLabelProps={{ shrink: true }}
              size="small"
            />
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                gridColumn: { xs: "1", sm: "1 / 3" },
                mt: 0.5,
              }}
            >
              <Button
                type="submit"
                variant="contained"
                startIcon={<SearchIcon sx={{ ml: 1 }} />}
                sx={{
                  flex: 1,
                  py: 1.2,
                  bgcolor: "#2e7d32",
                  fontWeight: "bold",
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#1b5e20" },
                }}
              >
                بحث عن رحلة
              </Button>
              <Button
                type="button"
                variant="outlined"
                onClick={handleReset}
                startIcon={<RestartAltIcon sx={{ ml: 1 }} />}
                sx={{
                  color: "white",
                  borderColor: "rgba(255,255,255,0.4)",
                  borderRadius: 2,
                  "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.08)" },
                }}
              >
                الكل
              </Button>
            </Box>
          </Paper>

          {/* عداد النتائج */}
          <Box sx={{ mt: 4, mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="subtitle1" fontWeight="bold" color="#1a2e22">
              الرحلات المتاحة ({filteredTrips.length})
            </Typography>
          </Box>

          {/* قائمة البطاقات (Cards) */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {filteredTrips.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  textAlign: "center",
                  borderRadius: 4,
                  border: "1px dashed",
                  borderColor: "divider",
                }}
              >
                <DirectionsCarIcon sx={{ fontSize: 48, color: "text.disabled", mb: 1 }} />
                <Typography variant="h6" color="text.secondary">
                  لا توجد رحلات مطابقة لبحثك
                </Typography>
                <Typography variant="body2" color="text.disabled" sx={{ mt: 0.5 }}>
                  جرّب تغيير خيارات البحث أو عرض جميع الرحلات
                </Typography>
              </Paper>
            ) : (
              filteredTrips.map((trip) => {
                const isSaved = savedIds.includes(trip.id);
                const availableSeats = trip.availableSeats ?? trip.seats;

                return (
                  <Card
                    key={trip.id}
                    elevation={0}
                    sx={{
                      borderRadius: 4,
                      border: "1px solid",
                      borderColor: "#e2e8f0",
                      bgcolor: "#ffffff",
                      overflow: "hidden",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 12px 28px rgba(0, 0, 0, 0.08)",
                        borderColor: "#2e7d32",
                      },
                    }}
                  >
                    {/* شريط علوي أخضر رفيع */}
                    <Box sx={{ height: 5, bgcolor: "#2e7d32" }} />

                    <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
                      {/* الصف العلوي: السائق + السعر */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 2.5,
                          flexWrap: "wrap",
                          gap: 1.5,
                        }}
                      >
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar sx={{ bgcolor: "#e8f5e9", color: "#2e7d32", width: 42, height: 42 }}>
                            <PersonIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold" color="#1a202c">
                              {trip.driverName || "سائق موثوق"}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {trip.car}
                            </Typography>
                          </Box>
                        </Stack>

                        <Chip
                          label={`${trip.price} دينار / مقعد`}
                          sx={{
                            bgcolor: "#e8f5e9",
                            color: "#1b5e20",
                            fontWeight: "bold",
                            fontSize: "0.95rem",
                            px: 1,
                            py: 2.2,
                            borderRadius: 2.5,
                          }}
                        />
                      </Box>

                      {/* مسار الرحلة (من -> إلى) */}
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          bgcolor: "#f8fafc",
                          border: "1px solid #edf2f7",
                          mb: 2.5,
                        }}
                      >
                        <Stack spacing={1.5}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <LocationOnIcon sx={{ color: "#2e7d32" }} />
                            <Box>
                              <Typography variant="caption" color="text.secondary" display="block">
                                نقطة الانطلاق
                              </Typography>
                              <Typography variant="body1" fontWeight="bold" color="#1a202c">
                                {trip.from}
                              </Typography>
                            </Box>
                          </Box>

                          <Divider sx={{ borderStyle: "dashed" }} />

                          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <FlagIcon sx={{ color: "#d32f2f" }} />
                            <Box>
                              <Typography variant="caption" color="text.secondary" display="block">
                                الوجهة
                              </Typography>
                              <Typography variant="body1" fontWeight="bold" color="#1a202c">
                                {trip.to}
                              </Typography>
                            </Box>
                          </Box>
                        </Stack>
                      </Box>

                      {/* شارات التفاصيل: التاريخ، الوقت، المقاعد */}
                      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                        <Chip
                          icon={<EventAvailableIcon sx={{ color: "#2e7d32 !important" }} />}
                          label={trip.date}
                          variant="outlined"
                          sx={{ borderRadius: 2, fontWeight: 500 }}
                        />
                        <Chip
                          icon={<AccessTimeIcon sx={{ color: "#2e7d32 !important" }} />}
                          label={trip.time}
                          variant="outlined"
                          sx={{ borderRadius: 2, fontWeight: 500 }}
                        />
                        <Chip
                          icon={<AirlineSeatReclineNormalIcon sx={{ color: "#2e7d32 !important" }} />}
                          label={`المقاعد المتاحة: ${availableSeats}`}
                          variant="outlined"
                          sx={{ borderRadius: 2, fontWeight: 500 }}
                        />
                      </Box>

                      {/* الملاحظات إن وجدت */}
                      {trip.notes && (
                        <Box
                          sx={{
                            mt: 2,
                            p: 1.5,
                            borderRadius: 2,
                            bgcolor: "#fffbeb",
                            borderRight: "3px solid #f59e0b",
                          }}
                        >
                          <Typography variant="body2" color="#78350f">
                            <strong>ملاحظة:</strong> {trip.notes}
                          </Typography>
                        </Box>
                      )}
                    </CardContent>

                    <Divider />

                    {/* أزرار التفاعل */}
                    <CardActions
                      sx={{
                        px: { xs: 2.5, sm: 3 },
                        py: 1.8,
                        bgcolor: "#fafafa",
                        justifyContent: "space-between",
                      }}
                    >
                      <Button
                        variant="contained"
                        disabled={availableSeats <= 0}
                        sx={{
                          bgcolor: "#2e7d32",
                          color: "#ffffff",
                          fontWeight: "bold",
                          px: 4,
                          py: 1,
                          borderRadius: 2.5,
                          boxShadow: "0 4px 12px rgba(46, 125, 50, 0.25)",
                          "&:hover": {
                            bgcolor: "#1b5e20",
                          },
                        }}
                      >
                        {availableSeats > 0 ? "حجز مقعد" : "ممتلئة"}
                      </Button>

                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Tooltip title={isSaved ? "إزالة من المحفوظات" : "حفظ الرحلة"}>
                          <IconButton
                            onClick={() => toggleSave(trip.id)}
                            sx={{
                              border: "1px solid #e2e8f0",
                              bgcolor: "white",
                              color: isSaved ? "#2e7d32" : "text.secondary",
                              "&:hover": { bgcolor: "#e8f5e9" },
                            }}
                          >
                            {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="مشاركة الرحلة">
                          <IconButton
                            onClick={() => handleShare(trip)}
                            sx={{
                              border: "1px solid #e2e8f0",
                              bgcolor: "white",
                              color: "text.secondary",
                              "&:hover": { bgcolor: "#e8f5e9", color: "#2e7d32" },
                            }}
                          >
                            <ShareOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </CardActions>
                  </Card>
                );
              })
            )}
          </Box>
        </Container>
      </Box>
      <Footer />
    </>
  );
}