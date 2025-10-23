'use client'

import SidebarMenu from "../components/SideBar";
import { IoLocation } from "react-icons/io5";
import { FaClock } from "react-icons/fa";
import { RiSaveFill } from "react-icons/ri";
import { TfiSharethis } from "react-icons/tfi";
import { FaArrowRight } from "react-icons/fa";
import { useState } from "react";


export default function ProfileExpert() {

    const [openIndex, setOpenIndex] = useState(false)

      const experiencias = [
    {
      titulo: "Treinador de Atletas",
      preco: " 500,00",
      descricao: "Treinei o Ramon Dino e fiz ele ser campeão do Mr. Olympia",
    },
    {
      titulo: "Psicólogo Esportivo",
      preco: "R$ 300,00/hr",
      descricao: "Auxiliei atletas no controle emocional antes de campeonatos",
    },
    {
      titulo: "Nutricionista Esportivo",
      preco: "R$ 250,00/hr",
      descricao: "Desenvolvi planos alimentares para atletas de elite",
    },
  ];

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null :index)
  }

    return (
        <div> 
            <SidebarMenu/>
            <div className="p-5 flex  gap-8" >
                <img className="w-30 h-30 rounded-lg " src="images/pacholok.jpeg" />
                <div className="flex flex-col gap-5">
                <h1 className="font-bold text-3xl" >Pacholok</h1>
               <div className="flex items-center gap-2" >
                 <IoLocation />
                 <p>Praia Grande, SP</p>
               </div>
              
               <div className="flex items-center gap-2" >
                  <FaClock />
                 <p>Horário Disponível: 11h - 22h</p>
               </div>
               <div className="flex justify-around" >
                <button className="rounded-full hover:bg-slate-200/30 p-3 transition" >
                    <RiSaveFill className="text-xl"  />
                </button>
                <button className="rounded-full hover:bg-slate-200/30 p-3 transition" >
                    <TfiSharethis className="text-xl"  />
                </button>
               </div>
                </div>
            </div>
            <hr></hr>
            <div>
                <ul className="p-5" >
                    <h1 className="text-2xl uppercase font-bold" >Experiências</h1>
                    {experiencias.map((exp, index) => (
                        <li key={index} >
                            <button onClick={() => toggleItem(index)} className="hover:bg-slate-200/30 p-2 transition rounded-md flex items-center gap-5">{exp.titulo} <FaArrowRight className={`${openIndex === index ? "rotate-90" : "rotate-0"}`} />
</button>
                    <div className={`flex flex-col bg-emerald-400/20 rounded-md transition-all duration-500 ease-in-out overflow-hidden
                         ${openIndex === index
                         ? 'p-3 opacity-100 max-h-40 mt-2' 
                         : 'opacity-0 max-h-0 mt-0'}`} >
                        <p className="font-bold text-lg" >R$ {exp.preco}/hr</p>
                        <p>{exp.descricao}/</p>
                    </div>
                    </li>
                    ))}
    
                </ul>
                <hr></hr>
                <div className="p-5" >
                    <h1 className="text-2xl uppercase font-bold" >Treinador de Atletas</h1>
                    <div className="flex items-center justify-center gap-10 mt-5" >
                        <div>
                            <h1 className="text-2xl font-bold md:text-5xl" >65</h1>
                            <p className="md:text-xl" >Trabalhos</p>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold md:text-5xl" >7.272</h1>
                            <p className="md:text-xl" >Horas</p>
                        </div>
                    </div>
                </div>
                <hr></hr>
                <div className="p-5" >
                    <h1 className="text-2xl uppercase font-bold" >Todos os trabalhos</h1>
                    <div className="flex items-center justify-center gap-10 mt-5" >
                        <div  className="flex flex-col items-center" >
                            <h1 className="text-2xl font-bold md:text-5xl"  >320</h1>
                            <p className="md:text-xl" >Trabalhos</p>
                        </div>
                        <div className="flex flex-col items-center" >
                            <h1 className="text-2xl font-bold md:text-5xl"  >22.233</h1>
                            <p className="md:text-xl" > Horas</p>
                        </div>
                    </div>
                </div>
                <hr></hr>
                <div className="flex flex-col items-center justify-center gap-5 p-5" >
                    <h1 className="text-2xl uppercase font-bold" >Pronto para trabalhar com Pacholok?</h1>
                    <div className="p-5" >
                        <button className="bg-fitness p-2 shadow-lg shadow-emerald-500/40 rounded-md hover:bg-emerald-500" >Entrar em Contato</button>
                    </div>
                </div>
            </div>
        </div>
    )
}