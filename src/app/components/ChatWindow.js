import axios from "axios";
import { useEffect, useState } from "react";
import { IoIosSend } from "react-icons/io";

export default function ChatWindow({chatId, participantId, messages, socketRef, senderId, participants}) {

   const [content, setContent] = useState()

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!content || !chatId || !participantId || !senderId) {
   return
  };

  socketRef.current.emit("sendMessage", {
    chatId: Number(chatId),   
    senderId: Number(senderId),
    content
  });

  setContent("");
};


    return (
        <div className="flex-1  max-h-[600px] flex flex-col pl-2 h-full items-center " >
                    
                <div className="overflow-auto md:w-full px-10 " >

{messages?.map((msg) => {
   console.log(participants)

   const senderName = msg.sender?.user?.name || msg.sender?.expert?.name;
   const senderImg = msg.sender?.user?.imageUrl || msg.sender?.expert?.imageUrl;
    const senderParticipant = participants.find(
    p => p.id === msg.senderParticipantId
  )

  const isExpert = senderParticipant?.userId === null
   return (
   
      <div className={`flex ${
        isExpert ? 'ml-auto' : 'mr-auto'
      } items-start gap-2.5 bg-emerald-500/20 p-3 w-4/5 md:w-3/5 rounded-md mt-7`}>
   <img class="w-8 h-8 rounded-full" src={senderImg} alt="Jese image"/>
   <div class="flex flex-col w-full max-w-[320px] leading-1.5 p-4 bg-neutral-secondary-soft rounded-e-base rounded-es-base">
      <div class="flex items-center space-x-1.5 rtl:space-x-reverse">
         <span class="text-sm font-semibold text-heading">{senderName}</span>
      </div>
      <p class="text-sm py-2.5 text-body">{msg.content}</p>
   </div>
</div>
   )
})}
</div>

        <form onSubmit={handleSubmit} className="flex items-center w-3/5" >
         
            <input className="bg-blue-200/20 w-4/5 md: w-full p-1 m-3 rounded-md"
            type="text"
            onChange={(e) => setContent(e.target.value)}
             />
         <button type="submit" className="text-2xl text-emerald-500" ><i><IoIosSend /></i></button>
         
        </form>
      </div>
    )
}