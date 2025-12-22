'use client'

import SideBar from "../components/SideBar";
import SearchInput from "../components/SearchInput";
import SearchResults from "../components/SearchResults";
import { useState } from "react";
import axios from "axios";

export default function searchExperts() {
    const [formData, setFormData] = useState({search: "", specialitie:"Nutricionista"})
    const [data, setData] = useState([])
    const [isOpen, setIsOpen] = useState(false)


     const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSelect = (value) => {
        setFormData((prev) => ({
            ...prev,
            specialitie: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
             
      try {
          const response = await axios.post('/api/seek-experts', {
            name: formData.search,
            specialitie: formData.specialitie
        })
     
     
        const apiData = await response.data
        setData(apiData.experts)
        setIsOpen(true)
           console.log(data)
      }
      catch (error) {
        console.log('Erro: ', error)
      }
    }

    return (
        <div className="" >
            <SideBar />
            <form onSubmit={handleSubmit} className={`p-7 flex flex-col items-center justify-center`} >
                <SearchInput 
                category={formData.specialitie}
                onChange={handleChange}
                handleSelect={handleSelect}   
                search={formData.search}
                />
               <div className={`${isOpen ? 'hidden' : 'flex flex-col items-center'} `} >
                 <h1 className="mt-5 text-xl md:text-3xl font-bold">Busque por especialistas de diversos setores que possam ajudar na sua evolução</h1>
                <img className="w-full md:w-1/3 " src="images/People search-rafiki.svg" />    
               </div>
            </form>
             <SearchResults category={formData.specialitie} data={data} status={`${isOpen ? 'flex' : 'hidden'}`} />
        </div>
    )
}