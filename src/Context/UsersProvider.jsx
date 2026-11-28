import { useAuth } from "../Hooks/useAuth";
import toast from "react-hot-toast";
import { UserContext } from "./UserContext";

export const UserPorvider =({children}) => {
      const {users ,getAllUsers} =useAuth();

    //delete users
    const deleteUsers=async (id)=>{
        try{
            const updatedUsers = users.filter((user) => user.id !== id )
            localStorage.setItem("users", JSON.stringify(updatedUsers))
            getAllUsers()
            toast.success("user deleted successfully")
        }catch(error){
           toast.error(error)
                console.log(error)
                return
        }
    }
    //updateUsers
    const updateUser =async(id,newData)=>{
        try{
            //  find the user who wanted to be updated
            const user =users.find((user) => user.id === id)
            //in case not found - error handling
            if(!user){
                toast.error("user not found")
                    return;
                
            }
            if(!newData){
                toast.error("please apdate!")
                return
            }
            //save all user data, but change the updated - role
            const newUser ={...user,role:newData}
            //map all users to update one user (selected user)
            const updatedUsers = users.map((user) =>
            user.id === id ? newUser:user,);
            localStorage.setItem("users" , JSON.stringify(updatedUsers))
            toast.success("user role updated")
            getAllUsers();//refresh
        }

        catch (error){
            toast.error(error)
            console.log(error)
            return;
        }
    }
    
    return (<UserContext.Provider  value={{deleteUsers ,updateUser}}>
        {children}
    </UserContext.Provider>)
}