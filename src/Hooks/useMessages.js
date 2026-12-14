//  import {  useState } from "react"
//  import toast from "react-hot-toast"

//   export const useMessgaes =()=>{
//      const [messages, setMessages] =useState(JSON.parse(localStorage.getItem ("messages")) || [])
//      const createMessage =async ({ name, email, message, rating }) =>{
//          try{
//              if(!name || !message){
//                  toast.error("please write your name and opinion!")
//                  return
//              }
//              const newMessage= {
//                  userName:name,
//                  userEmail:email,
//                  userMessage:message,
//                  userRating:rating,
//                  id:Date.now(),
//                  status:"pending"
//              }
//              const newMessages=[...messages,newMessage]
//              setMessages(newMessages)
//              localStorage.setItem("messages",JSON.stringify(newMessages))
//              toast.success("you message sent to admin review!")
              

//             }
//          catch (error){
//              toast.error(error)
//                 console.log(error)
//                 return

           
//          }
        

//      }




//      return{ createMessage, messages }
//   }
import { useState } from "react";
import toast from "react-hot-toast";

function getStoredMessages() {
  try {
    const parsed = JSON.parse(localStorage.getItem("messages"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const useMessgaes = () => {
  const [messages, setMessages] = useState(getStoredMessages);

  const createMessage = async ({ name, email, message, rating }) => {
    try {
      if (!name || !message) {
        toast.error("please write your name and opinion!");
        return;
      }

      const newMessage = {
        userName: name,
        userEmail: email,
        userMessage: message,
        userRating: rating,
        id: Date.now(),
        status: "pending",
      };

      const currentMessages = getStoredMessages();
      const newMessages = [...currentMessages, newMessage];
      setMessages(newMessages);
      localStorage.setItem("messages", JSON.stringify(newMessages));
      toast.success("you message sent to admin review!");
    } catch (error) {
      toast.error(String(error));
      console.log(error);
    }
  };

  const deleteMessage = (id) => {
    const currentMessages = getStoredMessages();
    const updatedMessages = currentMessages.filter((msg) => msg.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem("messages", JSON.stringify(updatedMessages));
    toast.success("Message rejected and deleted");
  };

  return { createMessage, deleteMessage, setMessages, messages };
};