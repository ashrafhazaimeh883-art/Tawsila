
// import {   useState } from "react";
// import {
//   Box,Button,Dialog,DialogActions, DialogContent,
//   DialogTitle,Paper,Table,TableRow, TextField,Typography, 
//   TableBody,TableCell,TableContainer,TableHead,
// } from "@mui/material";
// import toast from "react-hot-toast";
 

// export default function DisplayTrips() {
//   const [trips, setTrips] = useState([]);
//   const [edits, setEdits] = useState({}); // التعديلات قبل الحفظ
//   const [tripToDelete, setTripToDelete] = useState(null);

//   // تحميل الرحلات من localStorage
 

//   // نحفظ المصفوفة الجديدة بالـ state وبالـ localStorage
//   const saveTrips = (newTrips) => {
//     setTrips(newTrips);
//     localStorage.setItem("trips", JSON.stringify(newTrips));
//   };

//   // تغيير قيمة (مقاعد أو سعر) لرحلة
//   const handleChange = (id, field, value) => {
//     setEdits({
//       ...edits,
//       [id]: { ...edits[id], [field]: value },
//     });
//   };

//   // هل في تعديل على هاي الرحلة؟
//   const hasChanges = (id) => !!edits[id];

//   const handleSave = (id) => {
//     const newTrips = trips.map((t) =>
//       t.id === id ? { ...t, ...edits[id] } : t
//     );
//     saveTrips(newTrips);

//     // نشيل التعديل بعد الحفظ
//     const rest = { ...edits };
//     delete rest[id];
//     setEdits(rest);

//     toast.success("Trip saved");
//   };

//   const handleDelete = () => {
//     const newTrips = trips.filter((t) => t.id !== tripToDelete.id);
//     saveTrips(newTrips);
//     setTripToDelete(null);
//     toast.success("Trip deleted");
//   };

//   return <>
 
//     <Box sx={{ p: 2, maxWidth: 1000, mx: "auto" }}>
//       <Typography variant="h4" sx={{ textAlign: "center", mb: 3 }}>
//         Manage Trips
//       </Typography>

//       {trips.length === 0 ? (
//         <Typography sx={{ textAlign: "center" }}>No trips yet</Typography>
//       ) : (
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead >
//               <TableRow sx={{bgcolor:"Brown"}}>
//                 <TableCell>Driver</TableCell>
//                 <TableCell>From</TableCell>
//                 <TableCell>To</TableCell>
//                 <TableCell>Time</TableCell>
//                 <TableCell>Seats</TableCell>
//                 <TableCell>Price</TableCell>
//                 <TableCell align="center">Actions</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {trips.map((trip) => (
//                 <TableRow  key={trip.id}>
//                   <TableCell>{trip.driverName}</TableCell>
//                   <TableCell>{trip.from}</TableCell>
//                   <TableCell>{trip.to}</TableCell>
//                   <TableCell>{trip.time}</TableCell>

//                   <TableCell>
//                     <TextField
//                       type="number"
//                       size="small"
//                       sx={{ width: 80 }}
//                       value={edits[trip.id]?.seats ?? trip.seats}
//                       onChange={(e) =>
//                         handleChange(trip.id, "seats", e.target.value)
//                       }/>
                
//                   </TableCell>

//                   <TableCell>
//                     <TextField
//                       type="number"
//                       size="small"
//                       sx={{ width: 80 }}
//                       value={edits[trip.id]?.price ?? trip.price}
//                       onChange={(e) =>
//                         handleChange(trip.id, "price", e.target.value)
//                       }/>
                    
//                   </TableCell>

//                   <TableCell align="center">
//                     <Button
//                       variant="contained"
//                       color="success"
//                       size="small"
//                       disabled={!hasChanges(trip.id)}
//                       onClick={() => handleSave(trip.id)}
//                       sx={{ mr: 1 }}
//                     >
//                       Save
//                     </Button>
//                     <Button
//                       variant="outlined"
//                       color="error"
//                       size="small"
//                       onClick={() => setTripToDelete(trip)}
//                     >
//                       Delete
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}

//       {/* نافذة تأكيد الحذف */}
//       <Dialog open={!!tripToDelete} onClose={() => setTripToDelete(null)}>
//         <DialogTitle>Delete trip?</DialogTitle>
//         <DialogContent>
//           <Typography>
//             Are you sure you want to delete this trip from {tripToDelete?.from}{" "}
//             to {tripToDelete?.to}?
//           </Typography>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setTripToDelete(null)}>Cancel</Button>
//           <Button color="error" onClick={handleDelete}>
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//    </>
// }
import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Table,
  TableRow,
  TextField,
  Typography,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
} from "@mui/material";
import toast from "react-hot-toast";
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
function loadTripsFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem("trips"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function DisplayTrips() {
  const [trips, setTrips] = useState(loadTripsFromStorage);
  const [edits, setEdits] = useState({}); // التعديلات قبل الحفظ
  const [tripToDelete, setTripToDelete] = useState(null);

  // نحفظ المصفوفة الجديدة بالـ state وبالـ localStorage
  const saveTrips = (newTrips) => {
    setTrips(newTrips);
    localStorage.setItem("trips", JSON.stringify(newTrips));
  };

  // تغيير قيمة (مقاعد أو سعر) لرحلة
  const handleChange = (id, field, value) => {
    setEdits({
      ...edits,
      [id]: { ...edits[id], [field]: value },
    });
  };

  // هل في تعديل على هاي الرحلة؟
  const hasChanges = (id) => !!edits[id];

  const handleSave = (id) => {
    const newTrips = trips.map((t) =>
      t.id === id ? { ...t, ...edits[id] } : t
    );
    saveTrips(newTrips);

    // نشيل التعديل بعد الحفظ
    const rest = { ...edits };
    delete rest[id];
    setEdits(rest);

    toast.success("Trip saved");
  };

  const handleDelete = () => {
    const newTrips = trips.filter((t) => t.id !== tripToDelete.id);
    saveTrips(newTrips);
    setTripToDelete(null);
    toast.success("Trip deleted");
  };

  return (
    <>
      <Box sx={{ p: 2,  bgcolor: "#f1f5f9", minHeight: "100vh" ,mx: "auto" }}>
        <Typography variant="h4" sx={{ textAlign: "center",color:"Black", mb: 3 }}>
          <DirectionsCarIcon color="primary" sx={{ fontSize: { xs: 26, sm: 32 } }}/> Manage Trips
        </Typography>

        {trips.length === 0 ? (
          <Typography sx={{ textAlign: "center" }}>No trips yet</Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "Brown" }}>
                  <TableCell sx={{ color: "white" }}>Driver</TableCell>
                  <TableCell sx={{ color: "white" }}>From</TableCell>
                  <TableCell sx={{ color: "white" }}>To</TableCell>
                  <TableCell sx={{ color: "white" }}>Time</TableCell>
                  <TableCell sx={{ color: "white" }}>Seats</TableCell>
                  <TableCell sx={{ color: "white" }}>Price</TableCell>
                  <TableCell sx={{ color: "white" }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {trips.map((trip) => (
                  <TableRow key={trip.id}>
                    <TableCell>{trip.driverName}</TableCell>
                    <TableCell>{trip.from}</TableCell>
                    <TableCell>{trip.to}</TableCell>
                    <TableCell>{trip.time}</TableCell>

                    <TableCell>
                      <TextField
                        type="number"
                        size="small"
                        sx={{ width: 80 }}
                        value={edits[trip.id]?.seats ?? trip.seats}
                        onChange={(e) =>
                          handleChange(trip.id, "seats", e.target.value)
                        }
                      />
                    </TableCell>

                    <TableCell>
                      <TextField
                        type="number"
                        size="small"
                        sx={{ width: 80 }}
                        value={edits[trip.id]?.price ?? trip.price}
                        onChange={(e) =>
                          handleChange(trip.id, "price", e.target.value)
                        }
                      />
                    </TableCell>

                    <TableCell align="center">
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        disabled={!hasChanges(trip.id)}
                        onClick={() => handleSave(trip.id)}
                        sx={{ mr: 1 }}
                      >
                        Save
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => setTripToDelete(trip)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* نافذة تأكيد الحذف */}
        <Dialog open={!!tripToDelete} onClose={() => setTripToDelete(null)}>
          <DialogTitle>Delete trip?</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to delete this trip from {tripToDelete?.from}{" "}
              to {tripToDelete?.to}?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTripToDelete(null)}>Cancel</Button>
            <Button color="error" onClick={handleDelete}>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
}