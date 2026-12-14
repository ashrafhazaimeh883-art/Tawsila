

// import { Box, Button, List, ListItem, ListItemButton } from "@mui/material";
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import GroupIcon from '@mui/icons-material/Group';
//  import ForumIcon from '@mui/icons-material/Forum';
//  import { useNavigate } from "react-router-dom";
// import XIcon from '@mui/icons-material/X';

// export default function Sidebar({Open,onclick}){
//    const navigate = useNavigate();
//    return<>
    
//     <Box sx={{position:"static",
//         height:"100vh",
//         width:Open ? "300px" :"65px",
//         bgcolor:"LightSkyBlue",
//         color:"FireBrick",
//         fontSize:"25px",
//         fontWeight:"blod",
//         textAlign:Open ? "left" :"center"


//     }}>
//       <Button onClick={onclick}><XIcon /></Button>

//         <List>
//             {Open ?(<>
//         <ListItem sx={{marginTop:1}}>   
//            <DashboardIcon />
//             <ListItemButton onClick={() => navigate("/admin/dashboard")}>Dashboard</ListItemButton>
//         </ListItem>
//         </>):(<>
//         <DashboardIcon onClick={() => navigate("/admin/dashboard")} />
//         </>)
//         }
//         {Open ? (<>
//         <ListItem>
//             <GroupIcon />
//             <ListItemButton onClick={() => navigate("/admin/ManageUsers")}>
//                 Manage Users
//             </ListItemButton>
//         </ListItem>
//         </>):(<>
//         <GroupIcon onClick={() => navigate("/admin/ManageUsers")}/>
//         </>)
//         }
        
         
//         {Open ? (<>
//         <ListItem>
//             <ForumIcon />
//             <ListItemButton onClick={() => navigate("/admin/ManageMessages")}>Manage Messages</ListItemButton>
//         </ListItem>
//         </>):(<>
//         <ForumIcon onClick={() => navigate("/admin/ManageMessages")} />
//         </>)}
       
        
//         </List>
//     </Box>
    
    
//     </>
// }
import {
  Box,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import ForumIcon from "@mui/icons-material/Forum";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/admin/dashboard", icon: <DashboardIcon /> },
  { label: "Manage Users", path: "/admin/ManageUsers", icon: <GroupIcon /> },
  { label: "Manage Trips", path: "/admin/ManageTrips", icon: <DirectionsCarIcon /> },
  { label: "Manage Messages", path: "/admin/ManageMessages", icon: <ForumIcon /> },
];

export default function Sidebar({ Open, onclick }) {
  const navigate = useNavigate();

  return <>
    <Box
      sx={{
        position: "static",
        height: "100vh",
        width: Open ? 300 : 65,
        flexShrink: 0,
        bgcolor: "LightSkyBlue",
        color: "FireBrick",
        transition: "width 0.25s ease",
        overflowX: "hidden",
          
      }}
    >
      {/* زر الفتح والإغلاق */}
      <Box
        sx={{
          display: "flex",
          justifyContent: Open ? "flex-end" : "center",
          p: 1,
        }}
      >
        <IconButton
          onClick={onclick}
          sx={{ color: "FireBrick" }}
          aria-label="toggle sidebar"
        >
          {Open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      {/* قائمة التنقل */}
      <List disablePadding>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ display: "block" }}>
            <Tooltip title={!Open ? item.label : ""} placement="right">
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  minHeight: 48,
                  justifyContent: Open ? "initial" : "center",
                  px: 2.5,
                  color: "FireBrick",
                }}>
              
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: Open ? 2 : "auto",
                    justifyContent: "center",
                    color: "inherit",
                  }}>
                
                  {item.icon}
                </ListItemIcon>
                {Open && (
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        fontSize: "18px",
                        fontWeight: "bold",
                        noWrap: true,
                      },
                    }}/>
                  
                )}
              </ListItemButton>
            </Tooltip>
          </ListItem>
        ))}
      </List>
    </Box>
  </>
}