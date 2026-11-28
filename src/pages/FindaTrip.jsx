import { useState } from "react"
import { Box, Typography, Container, TextField, Button, Paper, Divider } from "@mui/material"
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar"
import EventAvailableIcon from "@mui/icons-material/EventAvailable"
import LocationOnIcon from "@mui/icons-material/LocationOn"
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import BookmarkTwoToneIcon from '@mui/icons-material/BookmarkTwoTone';




export default function FindaTrip() {
  const [trips] = useState(() => JSON.parse(localStorage.getItem("trips")) || [])
  const [search, setSearch] = useState({ from: "", to: "", date: "", time: "" })
  const [filteredTrips, setFilteredTrips] = useState(trips)

  const handleSearch = (event) => {
    event.preventDefault()
    const results = trips.filter((trip) => {
      const matchesFrom = !search.from || trip.from?.toLowerCase().includes(search.from.toLowerCase())
      const matchesTo = !search.to || trip.to?.toLowerCase().includes(search.to.toLowerCase())
      const matchesDate = !search.date || trip.date === search.date
      const matchesTime = !search.time || trip.time === search.time
      return matchesFrom && matchesTo && matchesDate && matchesTime
    })
    setFilteredTrips(results)
  }

  return (
    <>
      <Header />
      <Box sx={{ bgcolor: "#f4f6f8", color: "DarkGreen", minHeight: "70vh", py: 4 }} dir="rtl">
        <Container maxWidth="md">
          <Typography variant="h4" textAlign="center" fontWeight="bold" sx={{ mb: 1 }}>ابحث عن رحلة</Typography>
          <Typography textAlign="center" sx={{ mb: 3 }}>ابحث عن رحلات من منطقتك إلى الجامعة</Typography>

          <Box component="form" onSubmit={handleSearch} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" }, gap: 2, p: 3, bgcolor: "#1e3a24", borderRadius: 4 }}>
            <TextField value={search.from} onChange={(event) => setSearch({ ...search, from: event.target.value })} sx={{ bgcolor: "white", borderRadius: 2 }} label="منطقة الانطلاق" placeholder="أدخل موقعك" />
            <TextField value={search.to} onChange={(event) => setSearch({ ...search, to: event.target.value })} sx={{ bgcolor: "white", borderRadius: 2 }} label="الجامعة" placeholder="أدخل وجهتك" />
            <TextField value={search.date} onChange={(event) => setSearch({ ...search, date: event.target.value })} type="date" sx={{ bgcolor: "white", borderRadius: 2 }} label="التاريخ" InputLabelProps={{ shrink: true }} />
            <TextField value={search.time} onChange={(event) => setSearch({ ...search, time: event.target.value })} type="time" sx={{ bgcolor: "white", borderRadius: 2 }} label="الوقت" InputLabelProps={{ shrink: true }} />
            <Box sx={{ display: "flex", gridColumn: { xs: "1", sm: "1 / 3" } }}>
              <Button type="submit" sx={{ bgcolor: "green", color: "white", width: "100%" }} variant="contained">بحث</Button>
            </Box>
          </Box>

          <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
            {filteredTrips.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
                <Typography color="text.secondary">لا توجد رحلات مطابقة لبحثك</Typography>
              </Paper>
            ) : filteredTrips.map((trip) => (
              <Paper key={trip.id} elevation={0} sx={{ p: { xs: 2.5, sm: 3  }, border: "1px solid", borderColor: "divider", borderRadius: 3 ,bgcolor:"DarkSeaGreen"}}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 2, flexWrap: "wrap" }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold" color="#1b5e20">
                      <LocationOnIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />
                      {trip.from} ← {trip.to}
                    </Typography>
                    <Typography sx={{ mt: 1 }}>
                      <EventAvailableIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />
                      {trip.date} - {trip.time}
                    </Typography>
                  </Box>
                  <Typography variant="h6" fontWeight="bold" color="#2e7d32">{trip.price} دينار</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                  <Typography><DirectionsCarIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />{trip.car}</Typography>
                  <Typography><AirlineSeatReclineNormalIcon fontSize="small" sx={{ ml: 0.5, verticalAlign: "middle" }} />المقاعد المتاحة: {trip.seats}</Typography>
                </Box>
                {trip.notes && <Typography sx={{ mt: 2 }} color="text.secondary">{trip.notes}</Typography>}
                <Box sx={{display:"flex", flexWrap:"wrap", gap:2 ,justifyContent:"space-around" ,marginTop:"5px"}}>
                   <Button sx={{bgcolor:"White", color:"black" ,"&:hover": {
                             backgroundColor: "#115e59",
                             color: "#ffffff",}}}
                             variant="contained">حجز مقعد</Button>
                   <Button sx={{bgcolor:"White", color:"black" ,"&:hover": {
                             backgroundColor: "#115e59",
                             color: "#ffffff",}}} variant="contained"><BookmarkTwoToneIcon fontSize="medium" /></Button>

                   <Button sx={{bgcolor:"White", color:"black" ,"&:hover": {
                             backgroundColor: "#115e59",
                             color: "#ffffff",}}} variant="contained"><ShareOutlinedIcon fontSize="small" />Share</Button>

                </Box>
               
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>
      <Footer />
    </>
  )
}
