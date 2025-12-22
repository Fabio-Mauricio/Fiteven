'use client'

import { Input } from "../components/ui/Input"
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion"
import axios from "axios";
import { useRouter } from "next/navigation";

export default function ExpertRegister() {

  const [step, setStep] = useState(1)
  const formRefs = [useRef(null), useRef(null), useRef(null), useRef(null)  ]
    const [formData, setFormData] = useState({})
    const [errors, setErrors] = useState({})
    const [isModalOpen, setIsModalOpen] = useState(false)
      const [preview, setPreview] = useState(null);
      const fileInput = useRef(null);
      const [description, setDescription] = useState('')
      const [experiences, setExperiences] = useState([])
      const [option, setOption] = useState()
      const [selectedSpecialities, setSelectedSpecialities] = useState([])
      const router = useRouter()
    
    const handleChange = (e) => {
    
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

  useEffect(() => {
    formRefs[step - 1].current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [step])


      useEffect(() => {
        return () => {
          if (preview) URL.revokeObjectURL(preview);
        };
      }, [preview]);

        const handleChangeFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      setFormData((prev) => ({ ...prev, file }));
    } else {
      setPreview(null);
      setFormData((prev) => {
        const copy = { ...prev };
        delete copy.file;
        return copy;
      });
    }
  };

        const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(errors)

        const data = new FormData()        
        e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Campo nome não pode estar vazio!";
    if (!formData.email) newErrors.email = "Digite um email válido!";
    if (!formData.password) newErrors.password = "Campo senha não pode estar vazio!";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "As senhas não coincidem";
    if (!formData.phone) newErrors.phone = "Campo telefone não pode estar vazio!";
    if (!formData.cep) newErrors.cep = "Campo CEP não pode estar vazio!";
    if (!formData.state) newErrors.state = "Campo estado não pode estar vazio!";
    if (!formData.city) newErrors.city = "Campo cidade não pode estar vazio!";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;


        Object.entries(formData).forEach(([key, value]) => {
          if (key !== 'file') {
            data.append(key, value)
          }
        })

        data.append("experiences", JSON.stringify(experiences))
        data.append(
          "specialities",
           JSON.stringify(selectedSpecialities)
          )
        if (formData.file) {
          data.append("file", formData.file)
        }

        try {
          const response = await axios.post("/api/register-expert", data)
          router.push('/')
          
        } catch (error) {
          console.error('Erro: ', error)
        }

  }

    const handleClick = () => {
      setIsModalOpen(true)

    }

    const handleChangeOption = (e) => {
      setIsModalOpen(false)

      const newExperience = {
        name: option,  
        description: description
      }

      setExperiences((prevExperiences) => [
        ...prevExperiences,
        newExperience
      ])

      formData.append("experiences", JSON.stringify(experiences))
    }

    const handleChangeSpecialities = (e) => {
      const values = Array.from(
        e.target.selectedOptions, 
        option => Number(option.value)
      )

      setSelectedSpecialities(values)
    }



    return (
        <div className="flex flex-col w-screen h-screen" >
            <div className={`flex flex-col items-center justify-center h-screen bg-gray-800 ${isModalOpen ? 'flex' : 'hidden'}`}>
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-900 rounded-2xl p-6 w-96 shadow-2xl relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl"
              >
                ✕
              </button>

              <h2 className="text-xl font-semibold text-center text-gray-200 mb-3">
                Descreva sua experiência como {option}
              </h2>

              <textarea
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Digite sua avaliação..."
                className="w-full h-28 p-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-800 resize-none"
              ></textarea>

              <div className="flex justify-center mt-5">
                <button
                  onClick={handleChangeOption}
                  className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 transition shadow-lg shadow-emerald-500/30"
                >
                  Enviar experiência
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
            <section className="bg-teal-700 p-10 text-center" >
                <h1 className="font-bold text-xl" >Vamos fazer o seu cadastro como um especialista, preencha o formulário</h1>
            </section>
            <div className=" p-10 flex flex-col items-center justify-center " >
                <form className="bg-fitness/30 backdrop-blur-md p-10 rounded-md -mt-10 border border-emerald-200/30 md:w-2/5 " >
                <h1 className="uppercase text-3xl font-bold text-center" >Dados da conta</h1>
                <label >
                                            Nome
                                        </label>
                                        <Input 
                                        name="name"
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Digite o nome de usuário"
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.name ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.name || ""}
                                        
                                        />
                                        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                <label >
                                            Email
                                        </label>
                                        <Input 
                                        name="email"
                                        onChange={handleChange}
                                        type="email"
                                        placeholder="Digite o email de usuário"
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
                                        placeholder="Digite uma senha"
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.password ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.password || ""}
                                        />
                                         {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

                <label >
                                            Confirmar senha
                                        </label>
                                        <Input 
                                        name="confirmPassword"
                                        onChange={handleChange}
                                        type="password"
                                        placeholder="Confirme sua senha"
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.confirmPassword ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.confirmPassword || ""}
                                        />
                                         {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
                                         
                <label >
                                            Número de telefone
                                        </label>
                                        <Input 
                                        name="phone"
                                        onChange={handleChange}
                                        type="number"
                                        placeholder="Digite o seu número de telefone "
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.phone ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.phone || ""}
                                        />
                                         {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                                     <div className="flex justify-center" >
                                            <button
  type="button"
  data-slot="button"
  className="mb-3 mt-2 flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&>svg]:px-4 gap-2 group bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-green-500/20"
  onClick={() => setStep(2)}
>
  Próximo
</button>
                                     </div>
            </form>

             {step >= 2 && (
                <motion.form
                 ref={formRefs[1]}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
                 className="bg-fitness/30 backdrop-blur-md p-10 rounded-md mt-20 border border-emerald-200/30 md:w-2/5" >
             <h1 className="uppercase text-3xl font-bold text-center" >Endereço</h1>
               <label >
                                            CEP
                                        </label>
                                        <Input 
                                        name="cep"
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Digite o CEP que reside"
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.cep ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.cep || ""}
                                        />
                <label >
                                            Estado
                                        </label>
                                        <Input 
                                        name="state"
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Digite o estado que reside"
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.state ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.state || ""}
                                        />
                <label >
                                            Cidade
                                        </label>
                                        <Input 
                                        name="city"
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="Digite a cidade que reside"
                                        className={`border p-2 rounded-md focus:outline-none ${
                                        errors.city ? "border-red-500" : "border-gray-300"
                                        }`}
                                        value={formData.city || ""}
                                        />
                                     <div className="flex justify-center" >
                                            <button
  type="button"
  data-slot="button"
  className="mb-3 mt-2 flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&>svg]:px-4 gap-2 group bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-green-500/20"
  onClick={() => setStep(3)}
>
  Próximo
</button>
                                     </div>
            </motion.form>
             )}
             {step >= 3 && (
                <motion.form
                 ref={formRefs[2]}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
                 className=" w-full mb-10 relative bg-fitness/30 backdrop-blur-md p-10 rounded-md mt-20 border border-emerald-200/30 md:w-2/5" >
             <h1 className="uppercase text-3xl font-bold text-center" >Especialidades</h1>
              
<div>
  <label for="countries" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Selecione suas especialidades</label>
  <select onChange={handleChangeSpecialities}
     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" >
    <option value={1} >Nutricionista</option>
    <option value={2}  >Personal Trainer</option>
    <option value={3} >Fisioterapeuta</option>
    <option value={4} >Preparador físico</option>
    <option value={5} >Psicólogo esportivo</option>
    <option value={6} >Médico esportivo</option>
  </select>

   <label for="countries" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Selecione suas experiências</label>
  <select onChange={(e) => {
    setOption(e.target.value) 
    setIsModalOpen(true)} }
     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" >
    <option >Nutricionista</option>
    <option>Personal Trainer</option>
    <option>Fisioterapeuta</option>
    <option>Preparador físico</option>
    <option>Psicólogo esportivo</option>
    <option>Médico esportivo</option>
  </select>
  
      
  <ul className="mt-5 flex gap-2 flex-wrap " >
    {experiences.map((exp) => {
      return (
        <li className="bg-emerald-500 w-30 p-2 rounded-lg " >{exp.name}</li>
      )
    })}
  </ul>
</div>


                                     <div className="flex justify-center" >
                                            <button
  type="button"
  data-slot="button"
  className="mb-3 mt-2 flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&>svg]:px-4 gap-2 group bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-green-500/20"
  onClick={() => setStep(4)}
>
  Próximo
</button>
                                     </div>
            </motion.form>
             )}
            {step >= 4 && (
                <motion.form
                onSubmit={handleSubmit}
                  ref={formRefs[3]}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
                 className="bg-fitness/30 backdrop-blur-md p-10 rounded-md mt-20 border border-emerald-200/30 md:w-2/5" >
             <h1 className="uppercase text-3xl font-bold text-center" >Escolha uma foto de perfil</h1>
               
                <input
                type="file"
                accept="image/*"
                hidden
                ref={fileInput}
                onChange={handleChangeFile}
              />
              <div className="flex justify-center mt-5 mb-5" >
                <button
                type="button"
                onClick={() => fileInput.current.click()}
                className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
              >
                Escolher imagem
              </button>
              </div>
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-80 h-80 rounded-xl object-cover mx-auto shadow-lg"
                />
              )}

                                     <div className="flex justify-center" >
                                            <button
  type="submit"
  data-slot="button"
  className="mb-3 mt-2 flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[&>svg]:px-4 gap-2 group bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-green-500/20"
>
  Enviar
</button>
                                     </div>
            </motion.form>
            )}
            </div>
        </div>
    )
}