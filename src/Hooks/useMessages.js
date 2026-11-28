 import {  useState } from "react"
 import toast from "react-hot-toast"

  export const useMessgaes =()=>{
     const [messages, setMessages] =useState(JSON.parse(localStorage.getItem ("messages")) || [])
     const createMessage =async ({ name, email, message, rating }) =>{
         try{
             if(!name || !message){
                 toast.error("please write your name and opinion!")
                 return
             }
             const newMessage= {
                 userName:name,
                 userEmail:email,
                 userMessage:message,
                 userRating:rating,
                 id:Date.now(),
                 status:"pending"
             }
             const newMessages=[...messages,newMessage]
             setMessages(newMessages)
             localStorage.setItem("messages",JSON.stringify(newMessages))
             toast.success("you message sent to admin review!")
              

            }
         catch (error){
             toast.error(error)
                console.log(error)
                return

           
         }
        

     }




     return{ createMessage, messages }
  }