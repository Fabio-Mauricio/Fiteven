'use client'

import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation' 
import useAuthStatus from "@/hooks/useAuthStatus"
import ProgChart from "../components/ProgChart"
import SideBar from "../components/SideBar"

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
                
               
                <div className="flex flex-col mt-3 md:flex-row items-center justify-center gap-10" >
                    <div>
                        <h1 className="text-3xl font-bold mb-5" >PESO</h1>
                        <div className="flex flex-col items-center justify-center gap-5 bg-emerald-600 p-20 rounded-lg shadow-2xs font-bold" >
                     
                            <h1 className="text-5xl" >80Kg</h1>
                            <p className="text-2xl" >Meta: 70Kg</p>
                            <p>Porcentagem do objetivo: 90% </p>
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