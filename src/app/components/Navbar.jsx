'use client'

import { FaMoon } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import ConfirmationModal from "./ui/ConfirmationModal";
import { FaUserAltSlash } from "react-icons/fa";


export default function Navbar() {

  const {theme, toggleTheme} = useTheme()
  const [isLogged, setIsLogged] = useState(false)
  const [user, setUser] = useState()
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
  async function checkAuth() {
    const res = await fetch("/api/check-token");
    const data = await res.json();

    if (data.loggedIn) {
      setIsLogged(true)
      setUser(data.user)

    } else {
      console.log("Usuário não logado");
    }
  }

  checkAuth();
}, [isLogged]);
 
  const handleClick = () => {
    if (isUserMenuOpen) {
      setIsUserMenuOpen(false)
    }
    else {
      setIsUserMenuOpen(true)
    }
  }


  const handleLogout = async () => {
    try {
      const response = await axios.post('/api/logout')
      setIsModalOpen(true)
      setIsLogged(false)
    }
    catch(e) {
      console.error('Erro ao fazer logout', e)
    }
  }


 const [isMenuOpen, setIsMenuOpen] = useState(false)
 const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  return (
    <nav className="bg-white dark:bg-gray-900/90 fixed w-full z-20 top-0 start-0 shadow-2xl backdrop-blur-md">
      <ConfirmationModal title={'Logout feito com sucesso'} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} icon={<FaUserAltSlash />} iconColor={'green'} />
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link href={'/'} className="flex items-center gap-2">
        <img src="/images/Logo.png" className="w-17" />
          <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
            FitEasy
          </span>
        </Link>

        <div className="relative flex items-center md:gap-3 md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          {isLogged ? (
            <div>
            <img className="w-15 h-15 rounded-full cursor-pointer" src={user.imageUrl} onClick={handleClick} alt="" />
           <div className={`right-0 md:right-auto absolute top-full z-50 trasition-opacity duration-200 ${isUserMenuOpen ? 'flex flex-col opacity-100' : 'hidden opacity-0 pointer-events-none'} my-4 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-sm dark:bg-gray-700 dark:divide-gray-600 `} id="user-dropdown">
        <div class="p-5">
          <span class="block text-sm text-gray-900 dark:text-white">{user.name}</span>
          <span class="block text-sm  text-gray-500 truncate dark:text-gray-400">{user.email}</span>
        </div>
        <ul class="py-2" aria-labelledby="user-menu-button">
          <li>
            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Dashboard</a>
          </li>
          <li>
            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Settings</a>
          </li>
          <li>
            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Earnings</a>
          </li>
          <li onClick={handleLogout} >
            <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Sign out</a>
          </li>
        </ul>
      </div>
      </div>
          ) : (
            <div className="flex gap-3">
              
              <Link href={'/register'}>
                <button
                  type="button"
                  className="text-white hover:bg-fitness focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-slate-800 dark:hover:bg-fitness dark:focus:ring-blue-800 transition"
                >
                  Cadastro
                </button>
              </Link>
              <Link href={'/login'}>
                <button
                  type="button"
                  className="text-white hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center bg-fitness dark:hover:bg-fitness-600 dark:focus:ring-blue-800"
                >
                  Login
                </button>
              </Link>
            </div>
          )}

          <button
            onClick={toggleTheme}
            className="text-fitness hidden md:flex text-xl rounded-full hover:bg-slate-200/30 p-3 transition"
          >
            <FaMoon />
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-sticky"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

        <div
          className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${
            isMenuOpen ? 'flex' : 'hidden'
          }`}
          id="navbar-sticky"
        >
          <ul className="text-sm text-neutral-200 flex flex-col p-4 md:p-0 mt-4 font-bold border border-gray-100 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 dark:border-gray-700 w-full">
            <li>
              <Link
                href="#"
                className="block py-2 px-3 bg-blue-700 rounded-sm md:bg-transparent md:text-fitness md:p-0 md:dark:text-fitness"
              >
                Página Inicial
              </Link>
            </li>
            <li>
              <Link
                href="/seek-experts "
                className="block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-fitness md:p-0 md:dark:hover:text-fitness  dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              >
                Buscar Especialistas
              </Link>
            </li>
            <li>
              <Link
                href="/chat"
                className="block py-2 px-3 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-fitness md:p-0 md:dark:hover:text-fitness  dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              >
                Chat
              </Link>
            </li>
            <li>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}