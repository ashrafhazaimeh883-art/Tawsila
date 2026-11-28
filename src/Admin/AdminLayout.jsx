// 
import { Box } from "@mui/material";
import Sidebar from "./Sidebar/Sidebar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(true);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return <>
      <Box sx={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      <Box sx={{ flexShrink: 0 }}>
        <Sidebar onclick={handleClick} Open={isOpen} />
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Outlet />
      </Box>
    </Box>
  </>
}