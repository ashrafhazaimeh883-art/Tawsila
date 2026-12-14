// import { useState } from "react"
// import toast from "react-hot-toast"
// import { useNavigate } from "react-router-dom"
// import { AuthContext } from "./AuthContext"
// export const  AuthProvider = ({ children }) =>{
//    const navigate =useNavigate() 
//       const [currentUser, setCurrentUser]=useState(JSON.parse(localStorage.getItem("currentUser")) || {},)

//     const[users,setUsers] =useState(JSON.parse(localStorage.getItem("users")) || [])
   
//     //get all users
//     const getAllUsers=async()=>{
//         try{
//             const users= JSON.parse(localStorage.getItem("users"))
//             setUsers(users)
//         }
//         catch(error){
//               toast.error(error)
//             console.log(error)
//             return
//         }

//     }



//     const register =async(data) =>{
//         try{
//             if(!data.name || !data.email || !data.password ||!data.confirmPassword ){
//                 toast.error("please fill all fields!")
//               return
//             }
//             if(data.name.length <=3){ 
//                 toast.error("please enter a valid name ")
//                 return
//             }
//             const emailRegex =/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
//                 if(!emailRegex.test(data.email)){
//                     toast.error("please enter a valid email")
//                     return
//                 }
//                 const isExist =users.find(user => user.email === data.email)
//                 if(isExist){
//                     toast.error("you already have account!")
//                     return
//                 }


//                 if(data.password !== data.confirmPassword){
//                     toast.error("passwords dont match!")
//                     return
//                 }
                
//                const newUser ={
//                 name:data.name,
//                 email:data.email,
//                 password:data.password,
//                 id:Date.now(),
//                 role:"user"
//                }
//                const newUsers = [...users,newUser]
//                  localStorage.setItem("users",JSON.stringify(newUsers))
//                  getAllUsers();
//                toast.success("registered successfully")
//                   navigate("/Login")   
                
//         }catch(error){
//             toast.error(error)
//             console.log(error)
//             return

//         }
      
     
     
//         }
//         const login =async(email,password)=>{
//             try{
//                 console.log(email,password)
//                 if(!email || !password){
//                     toast.error("please fill all fielde!")
//                     return
                    
//                 }  
//               const isExsit =users.find(user => user.email === email)
//               if(!isExsit){
//                 toast.error("you dont have an account!")
//                 return
//               }
//               if(isExsit.password !== password){
//                 toast.error("password is not correct")
//                 return
//               }
//                setCurrentUser(isExsit)
//                localStorage.getItem("currentUser",JSON.stringify(isExsit))
//                toast.success("login successfuly, please login to continue ")
             
//               if(isExsit.role === "user"){
//                 navigate("/")
//               }else if(isExsit.role ==="admin"){
//                 navigate("/admin/dashboard")
//               }
//             }

//             catch(error){
//                 toast.error(error)
//                 console.log(error)
//                 return

//             }
//         }
   
   
   
//     return (<AuthContext.Provider value={{
//         users,login,register,currentUser,getAllUsers}}>
//         {children}
//     </AuthContext.Provider>)

// }
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

// الأدمن الافتراضي: لازم يكون موجود دايماً
const DEFAULT_ADMIN = {
  id: 1,
  name: "Admin",
  email: "admin@tawsila.com",
  password: "Admin@123",
  role: "admin",
};

// قراءة آمنة من localStorage
const readStorage = (key, fallback) => {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return saved ?? fallback;
  } catch {
    return fallback;
  }
};

// الدور القديم "user" بيصير "passenger"
const fixRole = (u) => (u.role === "user" ? { ...u, role: "passenger" } : u);

// نتأكد إن الأدمن موجود حتى لو في بيانات قديمة
const loadUsers = () => {
  const saved = readStorage("users", []);
  const list = Array.isArray(saved) ? saved.map(fixRole) : [];
  const hasAdmin = list.some((u) => u.email === DEFAULT_ADMIN.email);
  return hasAdmin ? list : [DEFAULT_ADMIN, ...list];
};

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState(loadUsers);

  // null = ما في مستخدم مسجل دخول
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = readStorage("currentUser", null);
    return saved?.email ? fixRole(saved) : null;
  });

  // حفظ المستخدمين
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // حفظ المستخدم الحالي (نفس المفتاح بالقراءة والكتابة)
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  // نبقي الدالة لأن صفحات ثانية ممكن تستخدمها
  const getAllUsers = () => {
    const saved = readStorage("users", []);
    setUsers(Array.isArray(saved) ? saved.map(fixRole) : []);
  };

  const register = (data) => {
    if (!data.name || !data.email || !data.password || !data.confirmPassword) {
      toast.error("Please fill all fields!");
      return;
    }
    if (data.name.trim().length < 3) {
      toast.error("Please enter a valid name");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    const email = data.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      toast.error("You already have an account!");
      return;
    }

    if (data.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords don't match!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: data.name.trim(),
      email,
      password: data.password,
      // راكب أو سائق فقط، ما بنسمح بأدمن من التسجيل
      role: data.role === "driver" ? "driver" : "passenger",
    };

    setUsers([...users, newUser]);
    toast.success("Registered successfully, please login");
    navigate("/login");
  };

  const login = (email, password) => {
    if (!email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) {
      toast.error("You don't have an account!");
      return;
    }
    if (found.password !== password) {
      toast.error("Password is not correct");
      return;
    }

    setCurrentUser(found);
    toast.success(`Welcome, ${found.name}`);

    if (found.role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/");
    }
  };

  const logout = () => {
    setCurrentUser(null);
    toast.success("Logged out");
    navigate("/");
  };

  // للأدمن: حذف وتعديل المستخدمين
  const deleteUser = (id) => setUsers(users.filter((u) => u.id !== id));

  const updateUser = (id, changes) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, ...changes } : u)));
    if (currentUser?.id === id) setCurrentUser({ ...currentUser, ...changes });
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        login,
        register,
        logout,
        getAllUsers,
        deleteUser,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};