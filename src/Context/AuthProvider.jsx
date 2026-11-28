import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "./AuthContext"
export const  AuthProvider = ({ children }) =>{
   const navigate =useNavigate() 
      const [currentUser, setCurrentUser]=useState(JSON.parse(localStorage.getItem("currentUser")) || {},)

    const[users,setUsers] =useState(JSON.parse(localStorage.getItem("users")) || [])
   
    //get all users
    const getAllUsers=async()=>{
        try{
            const users= JSON.parse(localStorage.getItem("users"))
            setUsers(users)
        }
        catch(error){
              toast.error(error)
            console.log(error)
            return
        }

    }



    const register =async(data) =>{
        try{
            if(!data.name || !data.email || !data.password ||!data.confirmPassword ){
                toast.error("please fill all fields!")
              return
            }
            if(data.name.length <=3){ 
                toast.error("please enter a valid name ")
                return
            }
            const emailRegex =/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
                if(!emailRegex.test(data.email)){
                    toast.error("please enter a valid email")
                    return
                }
                const isExist =users.find(user => user.email === data.email)
                if(isExist){
                    toast.error("you already have account!")
                    return
                }


                if(data.password !== data.confirmPassword){
                    toast.error("passwords dont match!")
                    return
                }
                
               const newUser ={
                name:data.name,
                email:data.email,
                password:data.password,
                id:Date.now(),
                role:"user"
               }
               const newUsers = [...users,newUser]
                 localStorage.setItem("users",JSON.stringify(newUsers))
                 getAllUsers();
               toast.success("registered successfully")
                  navigate("/Login")   
                
        }catch(error){
            toast.error(error)
            console.log(error)
            return

        }
      
     
     
        }
        const login =async(email,password)=>{
            try{
                console.log(email,password)
                if(!email || !password){
                    toast.error("please fill all fielde!")
                    return
                    
                }  
              const isExsit =users.find(user => user.email === email)
              if(!isExsit){
                toast.error("you dont have an account!")
                return
              }
              if(isExsit.password !== password){
                toast.error("password is not correct")
                return
              }
               setCurrentUser(isExsit)
               localStorage.getItem("currentUser",JSON.stringify(isExsit))
               toast.success("login successfuly, please login to continue ")
             
              if(isExsit.role === "user"){
                navigate("/")
              }else if(isExsit.role ==="admin"){
                navigate("/admin/dashboard")
              }
            }

            catch(error){
                toast.error(error)
                console.log(error)
                return

            }
        }
   
   
   
    return (<AuthContext.Provider value={{
        users,login,register,currentUser,getAllUsers}}>
        {children}
    </AuthContext.Provider>)

}