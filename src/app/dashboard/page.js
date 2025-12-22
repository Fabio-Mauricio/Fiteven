'use client'

import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation' 
import useAuthStatus from "@/hooks/useAuthStatus"
import ProgChart from "../components/ProgChart"
import SideBar from "../components/SideBar"
import { FaLongArrowAltDown } from "react-icons/fa";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuthStatus();
    const router = useRouter();

    useEffect(() => {
        
        console.log(isAuthenticated)
        if (!isLoading) {
       
            if (!isAuthenticated) {
              
                router.replace('/login'); 
            }
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading) {

        return (
            <div className="flex items-center justify-center h-screen">
                <p>Verificando acesso...</p>
            </div>
        );
    }

    return (
        <div>
           <SideBar />
           <div className="p-5" >
                <div className="text-2xl font-bold" >
   
                    <h1>Dashboard de {user?.name || 'Seu Perfil'}</h1> 
                </div>
                
               
                <div className="flex flex-col md:flex-row justify-between" >
                    <div className="flex flex-col mt-3 items-center justify-center gap-10" >
                        <h1 className="text-3xl font-bold uppercase" >Medidas</h1>
                        <div className="w-full md:w-102 flex flex-col items-center justify-center gap-5 bg-emerald-600 p-20 rounded-lg shadow-2xs font-bold" >
                            
                    <dl class="w-full text-heading divide-y divide-default">
                        <div class="flex flex-col py-3">
                            <dt class="mb-1 text-body">Cintura</dt>
                            <dd class="text-lg font-medium">70 CM</dd>
                        </div>
                        <div class="flex flex-col pt-3">
                            <dt class="mb-1 text-body">Quadril </dt>
                            <dd class="text-lg font-medium">70 CM</dd>
                        </div>
                        <div class="flex flex-col pt-3">
                            <dt class="mb-1 text-body">Braço </dt>
                            <dd class="text-lg font-medium">45 CM</dd>
                        </div>
                        <div class="flex flex-col pt-3">
                            <dt class="mb-1 text-body">Quadril </dt>
                            <dd class="text-lg font-medium">70 CM</dd>
                        </div>
                        <div class="flex flex-col pt-3">
                            <dt class="mb-1 text-body">Coxa </dt>
                            <dd class="text-lg font-medium">70 CM</dd>
                        </div>
                        <div class="flex flex-col pt-3">
                            <dt class="mb-1 text-body">Panturrinha </dt>
                            <dd class="text-lg font-medium">70 CM</dd>
                        </div>
                    </dl>

                        </div>
                    
           
                </div>
                   <div className="flex flex-col mt-3 items-center justify-center gap-10" >
                        <h1 className="text-3xl font-bold uppercase" >Gordura Corporal</h1>
                        <div className="w-full md:w-112 flex flex-col items-center justify-center gap-5 bg-emerald-600 p-20 rounded-lg shadow-2xs font-bold" >
                              <h1 className="text-7xl" >20% Kg</h1>
                       <div className="flex items-center justify-center text-4xl text-emerald-500" >
                        <h1 >5% </h1>
                        <FaLongArrowAltDown className="text-3xl " />
                       </div>
                        </div> 
                    
           
                </div>
                 <div className="flex flex-col mt-3 items-center justify-center gap-10" >
                        <h1 className="text-3xl font-bold uppercase" >Peso</h1>
                        <div className="w-full md:w-102 flex flex-col items-center justify-center gap-5 bg-emerald-600 p-20 rounded-lg shadow-2xs font-bold" >
                              <h1 className="text-7xl" >80 Kg</h1>
                       <div className="flex items-center justify-center text-4xl text-emerald-500" >
                        <h1 >5 KG </h1>
                        <FaLongArrowAltDown className="text-3xl " />
                       </div>
                        </div> 
                    
           
                </div>
                </div>
                <div className="text-2xl font-bold mt-10 " >
                    <h1>Análise total</h1>
                    <div className="p-2 md:p-10 bg-emerald-300/10 rounded-md mt-5" >
                        <ProgChart />
                    </div>
                </div>
           </div>
        </div>
    );
}