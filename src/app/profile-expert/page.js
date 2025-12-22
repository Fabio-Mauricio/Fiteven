"use client"

import SidebarMenu from "../components/SideBar";
import { IoLocation } from "react-icons/io5";
import { FaPhone, FaStar } from "react-icons/fa";
import { RiSaveFill } from "react-icons/ri";
import { TfiSharethis } from "react-icons/tfi";
import { FaArrowRight } from "react-icons/fa";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import RatingModalCard from "../components/RatingModalCard";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {io} from "socket.io-client"
import ConfirmationModal from "../components/ui/ConfirmationModal";
import { MdError } from "react-icons/md";
import ToastProvider from "../utils/toastProvider";
import { toast } from "react-toastify";

export default function ProfileExpert() {
    

    const [openIndex, setOpenIndex] = useState(false)
    const searchParams = useSearchParams()
    const fromLink = searchParams.get("fromLink")
    const router = useRouter()
    const id = searchParams.get("id")
    const [expert, setExpert] = useState([])
    const [isLogged, setIsLogged] = useState()
    const [isOpen, setIsOpen] = useState(false)
    const [experiences, setExperiences] = useState([])
    const [copied, setCopied] = useState(false)

  const [userId, setUserId] = useState(null)
  const socketRef = useRef(null)

  useEffect(() => {
  async function checkAuth() {
    const res = await fetch("/api/check-token");
    const data = await res.json();

   setUserId(data.user.id)
  }

  checkAuth();
}, []); 

useEffect(() => {
  socketRef.current = io("http://localhost:3000", {
    path: "/api/socket",
  })

  const socket = socketRef.current
      socket.on("connect", () => {
    console.log("socket conectado", socket.id)
  })

    return () => {
    if(socketRef.current) {
     socketRef.current.disconnect()
    } 
    }
 }, [])

 const handleSubmit = async (userId, expertId) => {

  const socket = socketRef.current

  if(!userId) {
    setIsOpen(true)
    return
  }

   if(!expertId) {
    return
  }

  socket.emit("createChat", {
  senderId:  userId,
  receivedId:  expertId
})

socket.once("chatCreated", (chat) => {
  console.log("Chat criado:", chat)
  router.push(`/chat?id=${chat.id}`)
})

socket.once("chatError", (err) => {
  console.error(err)
  alert(err.error)
})

 }

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null :index)
  }

  useEffect(() => {

        if(fromLink !== "true") {
            router.push("/seek-experts")
        }
   
        async function fetchExpert() {
        try {
        const response = await axios.get(`/api/${id}/get-expert`)
        setExpert(response.data.expert)
        setExperiences(response.data.expert.experiences)

        }  catch (e) {
        console.log('Ocorreu um erro', e)
    }
        }

    if(id) {
        fetchExpert()
        console.log(experiences)
    }
  }, [id, fromLink, router])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    toast.success('Link copiado!')
    } catch(e) {

    }
  };

    return (
      
        <div className="w-full items-center justify-center"> 
        <ToastProvider />
          <div >
            <ConfirmationModal iconColor={'red'} title={"Necessário estar logado para contatar o especialista"} icon={<MdError />} isOpen={isOpen} onClose={() => setIsOpen(false)} />
          </div>
            <SidebarMenu/>
            <div className="p-5 flex  gap-8" >
                <img className="w-30 h-30 rounded-lg " src={expert.imageUrl} />
                <div className="flex flex-col gap-5">
                <h1 className="font-bold text-3xl" >{expert.name}</h1>
               <div className="flex items-center gap-2" >
                 <IoLocation />
                 <p>{expert.city}, {expert.state}</p>
               </div>
              
               <div className="flex items-center gap-2" >
                  <FaPhone />
                 <p>{expert.phone}</p>
               </div>
               
               
               <div className="flex justify-around" >
                <button className="rounded-full hover:bg-slate-200/30 p-3 transition" >
                    <TfiSharethis onClick={handleCopy} className="text-xl"  />
                </button>
                    <RatingModalCard data={expert} />
               </div>
                </div>
            </div>
            <hr></hr>
            <div>
                <ul className="p-5" >
                    <h1 className="text-2xl uppercase font-bold" >Experiências</h1>
                    {experiences.map((exp, index) => (
                        <li key={index} >
                            <button onClick={() => toggleItem(index)} className="hover:bg-slate-200/30 p-2 transition rounded-md flex items-center gap-5">{exp.category} <FaArrowRight className={`${openIndex === index ? "rotate-90" : "rotate-0"}`} />
</button>
                    <div className={`flex flex-col bg-emerald-400/20 rounded-md transition-all duration-500 ease-in-out overflow-hidden
                         ${openIndex === index
                         ? 'p-3 opacity-100 max-h-40 mt-2' 
                         : 'opacity-0 max-h-0 mt-0'}`} >
                        <p>{exp.experienceDescription}/</p>
                    </div>
                    </li>
                    ))}
    
                </ul>
               
                <hr></hr>
                <div className="flex flex-col items-center justify-center gap-5 p-5" >
                    <h1 className="text-2xl uppercase font-bold" >Pronto para trabalhar com Pacholok?</h1>
                    <div className="p-5" >
                        <button onClick={() => handleSubmit(userId, expert.id)}
                        className="p-2 bg-emerald-400 rounded-lg hover:bg-emerald-700 transition"
>
  Entrar em Contato
</button>
                    </div>
                </div>
            </div>
        </div>
    )
}