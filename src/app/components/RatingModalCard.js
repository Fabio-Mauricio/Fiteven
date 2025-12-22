"use client"
import { useState } from "react"
import {FaStar } from "react-icons/fa"; 
import { Star } from "lucide-react"
import axios from "axios"

export default function RatingModalCard({data, initialRating = 0}) {
  const [isOpen, setIsOpen] = useState(false)
   const [rating, setRating] = useState(initialRating)
  const [hover, setHover] = useState(0)
  const [loading, setLoading] = useState(false)
  const [comment, setComment] = useState("")

   async function handleRating(value) {
    setLoading(true)
    setRating(value)
    alert('Avaliado')
    try {
       await axios.post(
        "/api/rating", 
        {
        expertId: data.id,
        value: value,
        comment: comment,
      },
      {
      headers: {
    "Content-Type": "application/json",
  }})
      console.log("Nota enviada com sucesso!")
    } catch (error) {
      console.error("Erro ao enviar nota:", error)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col items-center justify-center">
    
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-full hover:bg-slate-200/30 p-3 transition"
      >
        <FaStar className="text-xl"  />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
         
          <div className="bg-white rounded-2xl shadow-xl p-6 w-96 relative">
        
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
            <div className="text-center">
              <img
                src={data.imageUrl}
                alt="Foto de perfil"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-semibold mb-2 text-gray-900">{data.name}</h2>
              <p className="text-gray-600 ">
                Dê uma avaliação para {data.name}
              </p>
              <div className="flex items-center justify-center p-5 " >
                <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          onClick={() => setRating(value)}
          onMouseEnter={() => setHover(value)}
          onMouseLeave={() => setHover(0)}
          disabled={loading}
        >
          <Star
            size={28}
            className={`${
              value <= (hover || rating)
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-400"
            } transition-colors duration-200`}
          />
        </button>
      ))}
    </div>
                
              </div>

              <textarea 
              placeholder="Escreva sua avaliação"
              className="w-full bg-gray-700 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
               >

              </textarea>
              <div className="p-5" >
                        <button onClick={() => handleRating(rating)} className="bg-fitness p-2 shadow-lg shadow-emerald-500/40 rounded-md hover:bg-emerald-500 transition" >Enviar avaliação</button>
                    </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
