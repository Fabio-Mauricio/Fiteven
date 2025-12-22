'use client'
import { useEffect, useRef, useState } from "react";
import ContactList from "../components/ContactList";
import axios from "axios";
import ChatWindow from "../components/ChatWindow";
import {io} from 'socket.io-client'
import { useRouter } from "next/navigation";
import ConfirmationModal from "../components/ui/ConfirmationModal";
import { FaUser } from "react-icons/fa";
import SidebarMenu from "../components/SideBar";

export default function Chat() {

      const [senderParticipantId, setSenderParticipantId] = useState(null)
      const [contacts, setContacts] = useState([])
      const [selectedChat, setSelectedChat] = useState(null)
      const [expertId, setExpertId] = useState()
      const socketRef = useRef(null)
      const [chatId, setChatId] = useState(null)
      const [messages, setMessages] = useState([])
      const [receiverParticipantId, setReceiverParticipantId] = useState(null);
      const [isModalOpen, setIsModalOpen] = useState(false)
      const [user, setUser] = useState([])
      const [data, setData] = useState([])

      const router = useRouter()

    useEffect(() => {
  async function checkAuth() {
    try {
      const res = await fetch("/api/check-token");
    const data = await res.json();
   setSenderParticipantId(data.user.id)
   setUser(data.user)
    } catch (e) {
      setIsModalOpen(true)
    }
   
  }

  checkAuth();
}, []); 
useEffect(() => {
  if (senderParticipantId) {
    axios.get(`/api/${senderParticipantId}/get-contacts`)
      .then((response) => {

        const contacts = response.data.map(chat => {

          const other = chat.participants.find(
            p => p.userId !== senderParticipantId && p.expertId !== senderParticipantId
          );

          return {
            chatId: chat.id,
            participantId: other.id,
            participant: other?.user || other?.expert || null
          };
        });

        setContacts(contacts);
      })
      .catch((err) => {
        console.log("Erro ao carregar contatos:", err);
      });
  }
}, [senderParticipantId]);


  const handleSelect = async (chatId, participantId) => {
  try {
    setSelectedChat(chatId);
    setReceiverParticipantId(participantId)

    const response = await axios.get(`/api/${chatId}/get-chat`);
    setMessages(response.data.messages);
  } catch (e) {
    console.error("Erro ao buscar chat", e);
  }
};


   useEffect(() => {
      socketRef.current = io({
         path: '/api/socket'
      })

      socketRef.current.emit("joinRoom", chatId)

      socketRef.current.on("newMessage", (msg) => {
         console.log("Nova Mensagem: ", msg)
         setMessages((prev) => [...prev, msg]);
      })

      return () => {
         socketRef.current.disconnect()
      }
   }, [])
   useEffect(() => {
  if (!socketRef.current || !selectedChat) return;
  
}, [selectedChat]);

   useEffect(() => {

  if(!selectedChat) return;

  async function loadMessages() {
    const res = await fetch(`/api/${selectedChat}/get-messages`);
    const data = await res.json();

    setMessages(data.messages);
    setData(data)


  const c = (res.data || []).map(chat => {
  const other = chat.participants.find(p =>
    p.userId !== senderParticipantId && p.expertId !== senderParticipantId
  );

  if(!other) return null

  return {
    chatId: chat.id,
    participant: {
      id: other.id,
      ...(other?.user || other?.expert || null)
    }
  };
}).filter(c => c.participant !== null);
  
  }

  loadMessages();
}, [selectedChat]);

const handleClose = () => {
  setIsModalOpen(false)

  router.push('/login')
}

   if(!senderParticipantId) {
      return (
         <div>
            <ConfirmationModal iconColor={'red'} title={'Necessário logar para acessar o chat'} isOpen={isModalOpen} onClose={handleClose} icon={<FaUser />} />
         </div>
      )
   }
    return (
        <div >
          <SidebarMenu />
            <div className="flex justify-between items-center p-8 " >
                <h1 className="text-4xl font-bold" >Chat</h1>
                <img 
                src={user.imageUrl}
                className="w-15 h-15 rounded-full "
                />
            </div>
            <div className=" flex overflow-hidden"  >
                <ContactList data={contacts} onSelect={handleSelect} />
                <ChatWindow 
   chatId={selectedChat}
   participantId={receiverParticipantId}  
   senderId={senderParticipantId}
   messages={messages}
   socketRef={socketRef}
   participants={data.participants}
/>
                </div>
        </div>
    )
}