"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "../components/ui/Input";
import ConfirmationModal from "../components/ui/ConfirmationModal";
import axios from "axios";

const Register = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [option, setOption] = useState(null);
  const fileInput = useRef(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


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
    const newErrors = {};
    if (!formData.name) newErrors.name = "Campo nome não pode estar vazio!";
    if (!formData.email) newErrors.email = "Digite um email válido!";
    if (!formData.password) newErrors.password = "Campo senha não pode estar vazio!";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "As senhas não coincidem";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const fileData = new FormData();
      if (formData.file) fileData.append("file", formData.file);

      const uploadRes = await axios.post("/api/upload", fileData);
      const imageUrl = uploadRes.data.imageUrl;

      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        imageUrl,
      };

      const response = await axios.post("/api/register", userData);
      console.log("Resposta da API:", response.data);

      setIsModalOpen(true);
      setFormData({});
      setPreview(null);
    } catch (error) {
      console.error("Erro no cadastro:", error);
    }
  };

  const handleClose = () => {
    setIsModalOpen(false);
    router.push("/login");
  };

  return (
    <div className="w-screen h-screen flex flex-col lg:flex-row items-center justify-between p-30">
      <div className="hidden lg:flex flex-col items-center text-4xl w-2/4 font-bold">
        <h1>
          Faça seu cadastro <br /> e{" "}
          <span className="text-emerald-500">acelere</span> suas reuniões
        </h1>
        <img
          src="/images/Gym-rafiki.svg"
          alt="Ilustração"
          className="mt-4 w-3/4 self-center"
        />
      </div>

      <div className="w-full lg:w-3/4 flex justify-center">
        {option === null && (
          <div className="md:w-[30rem] w-screen bg-white/50 dark:bg-green-900/10 backdrop-blur-xl ring-2 ring-emerald-400/90 dark:ring-emerald-700/10 rounded-3xl shadow-2xl shadow-emerald-500/10 dark:shadow-emerald-400/10 flex flex-col items-center justify-center p-20">
            <h1 className="mt-5 mb-6 uppercase font-bold text-3xl text-center">
              Em qual desses você se encaixa?
            </h1>
            <div className="flex flex-col w-3/4">
              <div className="flex justify-center gap-7 md:justify-center md:gap-5">
                <button
                  onClick={() => setOption("client")}
                  className="mb-3 mt-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-md shadow-lg shadow-green-500/20"
                >
                  Cliente
                </button>

                <Link
                  href="/expert-register"
                  className="mb-3 mt-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-md shadow-lg shadow-green-500/20"
                >
                  Especialista
                </Link>
              </div>
              <Link
                className="hover:underline underline-offset-1 text-center mb-3"
                href="/login"
              >
                Já possui uma conta?{" "}
                <span className="text-emerald-500">Entre com ela</span>
              </Link>
            </div>
          </div>
        )}

        {option === "client" && (
          <form
            onSubmit={handleSubmit}
            className="md:w-[30rem] w-full bg-white/50 dark:bg-green-900/10 backdrop-blur-xl ring-2 ring-emerald-400/90 dark:ring-emerald-700/10 rounded-3xl shadow-2xl shadow-emerald-500/10 dark:shadow-emerald-400/10 flex flex-col items-center justify-center p-6"
          >
            <h1 className="mt-5 mb-6 uppercase font-bold text-3xl text-center">
              Cadastre-se
            </h1>
            <div className="flex flex-col w-3/4 gap-3">
              <input
                type="file"
                accept="image/*"
                hidden
                ref={fileInput}
                onChange={handleChangeFile}
              />
              <button
                type="button"
                onClick={() => fileInput.current.click()}
                className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
              >
                Escolher imagem
              </button>
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-32 h-32 rounded-xl object-cover mx-auto shadow-lg"
                />
              )}

              <label>Nome de usuário</label>
              <Input
                name="name"
                onChange={handleChange}
                type="text"
                placeholder="Digite o nome de usuário"
                value={formData.name || ""}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

              <label>Email</label>
              <Input
                name="email"
                onChange={handleChange}
                type="email"
                placeholder="Digite o email"
                value={formData.email || ""}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

              <label>Senha</label>
              <Input
                name="password"
                onChange={handleChange}
                type="password"
                placeholder="Digite a senha"
                value={formData.password || ""}
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

              <label>Confirme a senha</label>
              <Input
                name="confirmPassword"
                type="password"
                onChange={handleChange}
                placeholder="Confirme a senha"
                value={formData.confirmPassword || ""}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
              )}

              <button
                type="submit"
                className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-md px-6 py-2 shadow-lg shadow-green-500/20"
              >
                Realizar cadastro
              </button>

              <Link
                className="hover:underline underline-offset-1 text-center mb-3"
                href="/login"
              >
                Já possui uma conta?{" "}
                <span className="text-emerald-500">Entre com ela</span>
              </Link>
            </div>
          </form>
        )}
      </div>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={handleClose}
        title="Cadastro"
        message="Cadastro realizado com sucesso."
      />
    </div>
  );
};

export default Register;
