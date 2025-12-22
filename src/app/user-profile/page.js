'use client'

import { FaMoon } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {io} from "socket.io-client"


export default function UserProfile() {
      const {theme, toggleTheme} = useTheme()
  const [isLogged, setIsLogged] = useState(false)

    return (
    <div className="w-screen h-screen flex flex-col lg:flex-row items-center justify-between p-30">
          <form
            className="w-[27rem] bg-white/50 dark:bg-green-900/10 backdrop-blur-xl ring-2 ring-emerald-400/90 dark:ring-emerald-700/10 rounded-3xl shadow-2xl shadow-emerald-500/10 dark:shadow-emerald-400/10 flex flex-col items-center justify-center p-6"
          >
            <img src={`${user.imageUrl}`} className="w-60 h-60 rounded-full border-5 border-slate-100 mb-5"  />
            <div className="flex flex-col w-3/4 gap-3 flex flex-col items-center">
            <h1 className="text-xl font-bold" >
            {user.name}
            </h1>
            <ul className="flex flex-col text-gray-200" >
            <li> Especialidade 1 </li>
            </ul>
            <hr className="mt-10 w-80" />

              <button
                type="submit"
                className=" bg-red-600 hover:bg-red-700 text-white font-medium rounded-md px-6 py-2 shadow-lg shadow-red-500/20"
              >
                Excluir conta
              </button>
            </div>
          </form>
      </div>
  );
};