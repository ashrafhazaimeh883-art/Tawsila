
import {Route,Routes}from "react-router-dom"
import Home from "./pages/Home"
import Register from "./Auth/Register"
import Login from "./Auth/Login"
import {Toaster} from "react-hot-toast"
 import Sidebar from "./Admin/Sidebar/Sidebar"
import CreateaTrip from "./pages/CreateaTrip"
import FindaTrip from "./pages/FindaTrip"
import ManageUsers from "./Admin/ManageUsers/Manage-Users"
import Contact from"../src/contact/Contact" 
import ManageMessages from "./Admin/ManageMessages/ManageMessages"
import AdminLayout from "./Admin/AdminLayout"
import AdminDashboard from "./Admin/AdminDashboard"
   function App() {
 
  return (
    <>
    <Toaster position="top-center"/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/Register" element={<Register />}/>
        <Route path="/Login" element={<Login />}/>
      

       <Route path="/sidebar"  element={<Sidebar />}/>
       <Route path="/create-trip" element={<CreateaTrip />}/>
       <Route path="/find-trip" element={<FindaTrip />}/>
       <Route path="/Contact" element={<Contact />}/>
       

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="ManageUsers" element={<ManageUsers />}/>
        <Route path="dashboard" element={<AdminDashboard />}/>
        <Route path="ManageMessages" element={<ManageMessages />}/>
      </Route>
        
      
      
      
      </Routes>
     
    </>
  )
}

export default App
