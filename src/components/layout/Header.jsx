// import{AppBar, Box,  Button,  Toolbar, Typography} from "@mui/material"
// import { useNavigate } from "react-router-dom"
// import RouteRoundedIcon from '@mui/icons-material/RouteRounded';
// // import DriveEtaSharpIcon from '@mui/icons-material/DriveEtaSharp';

// export default function Header(){
//    const navegate=useNavigate()
//         return<>
//         <AppBar position="sticky">
//             <Toolbar sx={{display:"flex", justifyContent:"space-between", bgcolor:"White", direction:"ltr"}}>
//                 <Typography sx={{color:"DarkBlue", fontSize:19}} onClick={() => navegate("/")}> <RouteRoundedIcon fontSize="small"/>Tawsila</Typography>
//                 <Box sx={{display:"flex", gap:3, flexWrap:"wrap", justifyContent:"center"}}>
//                     <Button onClick={() => navegate("/create-trip")}>Create a trip</Button>
//                     <Button onClick={() => navegate("/find-trip")}>Search for a trip</Button>
//                     <Button onClick={() => navegate("/Contact")}>Contact</Button>
//                     <Button onClick={() => navegate("/admin")}>AdminDashboard</Button>
                    
//                 </Box>
//                 <Box sx={{display:"flex", flexWrap:"wrap" }}>
//                 <Button sx={{color:"DarkGreen", fontSize:"17px"}} onClick={()=> navegate("/login")}>Login</Button>
//                 <Button sx={{bgcolor:"DarkBlue", borderRadius:"13px", fontSize:"17px"}} onClick={() => navegate("/Register")}>Register</Button>
                    
//                 </Box>

//             </Toolbar>
//         </AppBar>
   
//     </>
// }
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import { useAuth } from "../../Hooks/useAuth";

export default function Header() {
  const navegate = useNavigate();
  const { currentUser, logout } = useAuth();

  return (
    <AppBar position="sticky">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          bgcolor: "White",
          direction: "ltr",
        }}
      >
        <Typography
          sx={{ color: "DarkBlue", fontSize: 19, cursor: "pointer" }}
          onClick={() => navegate("/")}
        >
          <RouteRoundedIcon fontSize="small" />
          Tawsila
        </Typography>

        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", justifyContent: "center" }}>
        
          {currentUser?.role === "driver" && (
            <Button onClick={() => navegate("/create-trip")}>Create a trip</Button>)}
          

          <Button onClick={() => navegate("/find-trip")}>Search for a trip</Button>
          <Button onClick={() => navegate("/Contact")}>Contact</Button>

          {currentUser?.role === "admin" && (
            <Button onClick={() => navegate("/admin/dashboard")}>AdminDashboard</Button>)}
          
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
          {currentUser ? (
            <>
              <Typography sx={{ color: "DarkGreen", fontSize: "16px" }}>
                {currentUser.name}
              </Typography>
              <Button
                sx={{ bgcolor: "DarkBlue", color: "white", borderRadius: "13px", fontSize: "17px" }}
                onClick={logout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                sx={{ color: "DarkGreen", fontSize: "17px" }}
                onClick={() => navegate("/login")}
              >
                Login
              </Button>
              <Button
                sx={{ bgcolor: "DarkBlue", color: "white", borderRadius: "13px", fontSize: "17px" }}
                onClick={() => navegate("/Register")}
              >
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}