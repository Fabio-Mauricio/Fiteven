"use client";
import React, {useState, useEffect} from "react"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "../components/ui/Input";
import LoginConfirmationModal from "../components/ui/LoginConfirmationModal";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { useSession, signIn, signOut } from "next-auth/react";
import { NextResponse } from "next/server";

const Login = () => {
    const router = useRouter()

    const [formData, setFormData] = useState({})
    const [errors, setErrors] = useState({})
    const [isModalOpen, setIsModalOpen] = useState(false)
    
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

        const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = {}

        if (!formData.email) newErrors.email = "Digite um email válido!";
        if (!formData.password) newErrors.password = "Campo senha não pode estar vazio!";

        setErrors(newErrors)

        if (Object.keys(newErrors).length === 0) {
      const response = await axios.post('/api/login/', {
          method: "POST",
    headers: { "Content-Type": "application/json" },
    email: formData.email,
    password: formData.password
      })

      const data = await response
      console.log('Resposta da API: ', data.data)
      setIsModalOpen(true)
      setFormData({ email: "", password: "" });
    }
    }

        const handleClose = () => {
        setIsModalOpen(false)

        router.push('/')
    }


    return (
        <div className=" w-screen h-screen flex items-center p-10 md:p-30" >     
                <div className="hidden lg:flex flex-col text-4xl w-2/4 font-bold" > 
                    <h1>Faça seu cadastro <br></br> e <span className="text-emerald-500">acelere</span> suas reuniões</h1>
                    <img className="w-lg" src="images/Gym-rafiki.svg" ></img>
                </div>
            <div className="w-full lg:w-2/4 flex justify-center" >
            <form 
            onSubmit={handleSubmit}
            className="w-130
            bg-white/50 dark:bg-green-900/10 
            backdrop-blur-xl 
            ring-2 ring-emerald-400/90 dark:ring-emerald-700/10 
            rounded-3xl 
            shadow-2xl shadow-emerald-500/10 dark:shadow-emerald-400/10 flex flex-col items-center justify-center" >
                        <h1 className="mt-5 mb-6 uppercase font-bold text-3xl text-center items-center" >
                            Login
                        </h1>
                        <div className="flex flex-col w-3/4" >
                         <label >
                            Email
                        </label>
                        <Input 
                        name="email"
                        onChange={handleChange}
                        type="email"
                        placeholder="Digite o email do usuário"
                        className={`border p-2 rounded-md focus:outline-none ${
                        errors.email ? "border-red-500" : "border-gray-300"
                        }`}
                        value={formData.email || ""}
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                         <label >
                            Senha
                        </label>
                        <Input 
                        name="password"
                        onChange={handleChange}
                        type="password"
                        placeholder="Digite a senha"
                        className={`border p-2 rounded-md focus:outline-none ${
                        errors.password ? "border-red-500" : "border-gray-300"
                        }`}
                        value={formData.password || ""}
                        />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                         <button
  type="submit"
  data-slot="button"
  className="mb-3 mt-2 inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&>svg]:px-4 gap-2 group bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-green-500/20"
>
  Entrar
</button>
<button onClick={() => signIn("google")} className="flex text-4xl cursor-pointer">
    <FcGoogle className="w-full" />
</button>
                        <Link className="hover:underline underline-offset-1 text-center mb-3" href={"/login"}>Ainda não possui uma conta? <span className="text-emerald-500">Crie uma conosco</span></Link>
                        </div>

                </form>
            </div>
            <LoginConfirmationModal
                    isOpen={isModalOpen}
                    onClose={() => handleClose()}
                    title={"Login"}
                    message={"Login realizado com sucesso."}
                  />
             <div>
                </div>
        </div>
    )
}

export default Login