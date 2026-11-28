

// import { 
//   Box, 
//   Button, 
//   FormControl, 
//   InputLabel, 
//   MenuItem, 
//   Select, 
//   Table, 
//   TableBody, 
//   TableCell, 
//   TableContainer, 
//   TableHead, 
//   TableRow, 
//   Typography, 
//   Paper,
//   Chip
// } from "@mui/material";
// import { 
//   Edit as EditIcon, 
//   Save as SaveIcon, 
//   Close as CloseIcon, 
//   Delete as DeleteIcon,
//   People as PeopleIcon 
// } from "@mui/icons-material";
// import { useAuth } from "../../Hooks/useAuth";
// import { useUsers } from "../../Hooks/useUsers";
// import { useState } from "react";
// import { FallingLeaves } from "falling-leaves/react";

// export default function ManageUsers() {
//   const { users } = useAuth();
//   const { deleteUsers, updateUser } = useUsers();
  
//   const [role, setNewRole] = useState(""); 
//   const [isUpdated, setIsUpdated] = useState(null); 

//   const handleSave = () => {
//     updateUser(isUpdated, role);
//     setIsUpdated(null);
//   };

//   return (
//     <Box sx={{ p: 4, bgcolor: "DimGrey", minHeight: "100vh" }}>
//       {/* Page Header */}
//               <FallingLeaves fullScreen shapes={["maple"]}/>

//       <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 1.5 }}>
//         <PeopleIcon color="primary" sx={{ fontSize: 32 }} />
//         <Typography variant="h4" sx={{ fontWeight: 600, color: "Gold" }}>
//           Manage Users
//         </Typography>
//       </Box>

//       {/* Users Table Container */}
//       <TableContainer 
//         component={Paper} 
//         elevation={2} 
//         sx={{ borderRadius: 2, overflow: "hidden" }}
//       >
//         <Table sx={{ minWidth: 650 }}>
//           <TableHead sx={{ bgcolor: "#f1f3f5" }}>
//             <TableRow>
//               <TableCell sx={{ fontWeight: 700, color: "#495057" }}>#</TableCell>
//               <TableCell sx={{ fontWeight: 700, color: "#495057" }}>Name</TableCell>
//               <TableCell sx={{ fontWeight: 700, color: "#495057" }}>Email</TableCell>
//               <TableCell sx={{ fontWeight: 700, color: "#495057" }}>Role</TableCell>
//               <TableCell sx={{ fontWeight: 700, color: "#495057", textAlign: "center" }}>Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {users && users.length > 0 ? (
//               users.map((user, idx) => {
//                 const isEditing = isUpdated === user.id;

//                 return (
//                   <TableRow 
//                     key={user.id || idx} 
//                     sx={{ 
//                       "&:hover": { bgcolor: "#f8f9fa" },
//                       transition: "background-color 0.2s ease"
//                     }}
//                   >
//                     <TableCell sx={{ color: "#6c757d" }}>{idx + 1}</TableCell>
//                     <TableCell sx={{ fontWeight: 500, color: "#212529" }}>{user.name}</TableCell>
//                     <TableCell sx={{ color: "#6c757d" }}>{user.email}</TableCell>
                    
//                     {/* Role Cell */}
//                     <TableCell>
//                       {isEditing ? (
//                         <FormControl size="small" sx={{ minWidth: 120 }}>
//                           <InputLabel>Role</InputLabel>
//                           <Select
//                             label="Role"
//                             value={role}
//                             onChange={(e) => setNewRole(e.target.value)}
//                           >
//                             <MenuItem value={"user"}>User</MenuItem>
//                             <MenuItem value={"admin"}>Admin</MenuItem>
//                           </Select>
//                         </FormControl>
//                       ) : (
//                         <Chip 
//                           label={user.role || "user"} 
//                           color={user.role === "admin" ? "secondary" : "default"}
//                           size="small"
//                           sx={{ textTransform: "capitalize", fontWeight: 500 }}
//                         />
//                       )}
//                     </TableCell>

//                     {/* Actions Cell */}
//                     <TableCell sx={{ textAlign: "center" }}>
//                       <Box sx={{ display: "flex", gap: 1, justifyContent: "center", alignItems: "center" }}>
//                         {isEditing ? (
//                           <>
//                             <Button 
//                               variant="contained" 
//                               color="success" 
//                               size="small"
//                               startIcon={<SaveIcon />}
//                               onClick={handleSave}
//                             >
//                               Save
//                             </Button>
//                             <Button 
//                               variant="outlined" 
//                               color="inherit" 
//                               size="small"
//                               startIcon={<CloseIcon />}
//                               onClick={() => setIsUpdated(null)}
//                             >
//                               Cancel
//                             </Button>
//                           </>
//                         ) : (
//                           <>
//                             <Button 
//                               variant="outlined" 
//                               color="primary" 
//                               size="small"
//                               startIcon={<EditIcon />}
//                               onClick={() => {
//                                 setIsUpdated(user.id);
//                                 setNewRole(user.role || "user");
//                               }}
//                             >
//                               Edit
//                             </Button>
//                             <Button 
//                               variant="outlined" 
//                               color="error" 
//                               size="small"
//                               startIcon={<DeleteIcon />}
//                               onClick={() => deleteUsers(user.id)}
//                             >
//                               Delete
//                             </Button>
//                           </>
//                         )}
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={5} sx={{ textAlign: "center", py: 4, color: "#6c757d" }}>
//                   No users found.
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// }
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
  Chip,
} from "@mui/material";
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Close as CloseIcon,
  Delete as DeleteIcon,
  People as PeopleIcon,
} from "@mui/icons-material";
import { useAuth } from "../../Hooks/useAuth";
import { useUsers } from "../../Hooks/useUsers";
import { useState } from "react";
import { FallingLeaves } from "falling-leaves/react";

export default function ManageUsers() {
  const { users } = useAuth();
  const { deleteUsers, updateUser } = useUsers();

  const [role, setNewRole] = useState("");
  const [isUpdated, setIsUpdated] = useState(null);

  const handleSave = () => {
    updateUser(isUpdated, role);
    setIsUpdated(null);
  };

  return<>
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
        bgcolor: "DarkMagenta",
        minHeight: "100vh",
        flexGrow: 1,
        minWidth: 0,
      }}
    >
      <FallingLeaves fullScreen shapes={["maple"]} />

      {/* Page Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 3,
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        <PeopleIcon color="primary" sx={{ fontSize: { xs: 26, sm: 32 } }} />
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            color: "Gold",
            fontSize: { xs: "1.5rem", sm: "2.125rem" },
          }}
        >
          Manage Users
        </Typography>
      </Box>

      {/* Users Table Container */}
      <TableContainer
        component={Paper}
        elevation={2}
        sx={{
          borderRadius: 2,
          overflowX: "auto",
          maxWidth: "100%",
        }}
      >
        <Table sx={{ minWidth: { xs: 520, sm: 650 } }}>
          <TableHead sx={{ bgcolor: "#f1f3f5" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: "#495057" }}>#</TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#495057" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#495057" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700, color: "#495057" }}>Role</TableCell>
              <TableCell
                sx={{ fontWeight: 700, color: "#495057", textAlign: "center" }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users && users.length > 0 ? (
              users.map((user, idx) => {
                const isEditing = isUpdated === user.id;

                return (
                  <TableRow
                    key={user.id || idx}
                    sx={{
                      "&:hover": { bgcolor: "#f8f9fa" },
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    <TableCell sx={{ color: "#6c757d" }}>{idx + 1}</TableCell>
                    <TableCell sx={{ fontWeight: 500, color: "#212529" }}>
                      {user.name}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "#6c757d",
                        wordBreak: "break-word",
                      }}
                    >
                      {user.email}
                    </TableCell>

                    {/* Role Cell */}
                    <TableCell>
                      {isEditing ? (
                        <FormControl size="small" sx={{ minWidth: 110 }}>
                          <InputLabel>Role</InputLabel>
                          <Select
                            label="Role"
                            value={role}
                            onChange={(e) => setNewRole(e.target.value)}
                          >
                            <MenuItem value={"user"}>User</MenuItem>
                            <MenuItem value={"admin"}>Admin</MenuItem>
                          </Select>
                        </FormControl>
                      ) : (
                        <Chip
                          label={user.role || "user"}
                          color={user.role === "admin" ? "secondary" : "default"}
                          size="small"
                          sx={{ textTransform: "capitalize", fontWeight: 500 }}
                        />
                      )}
                    </TableCell>

                    {/* Actions Cell */}
                    <TableCell sx={{ textAlign: "center" }}>
                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          justifyContent: "center",
                          alignItems: "center",
                          flexWrap: "wrap",
                        }}
                      >
                        {isEditing ? (
                          <>
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              startIcon={<SaveIcon />}
                              onClick={handleSave}
                            >
                              Save
                            </Button>
                            <Button
                              variant="outlined"
                              color="inherit"
                              size="small"
                              startIcon={<CloseIcon />}
                              onClick={() => setIsUpdated(null)}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="outlined"
                              color="primary"
                              size="small"
                              startIcon={<EditIcon />}
                              onClick={() => {
                                setIsUpdated(user.id);
                                setNewRole(user.role || "user");
                              }}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                              startIcon={<DeleteIcon />}
                              onClick={() => deleteUsers(user.id)}
                            >
                              Delete
                            </Button>
                          </>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  sx={{ textAlign: "center", py: 4, color: "#6c757d" }}
                >
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  </>
}