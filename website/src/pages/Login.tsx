import { useState } from "react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

export default function Login(){

 const [email,setEmail]=useState("")
 const [password,setPassword]=useState("")
 const navigator = useNavigate();
 const login = async()=>{

  const res = await api.post("/auth/login",{email,password})

  localStorage.setItem("token",res.data.token)
  localStorage.setItem("role",res.data.role)

  window.location.href="/dashboard"
 }

 return(
  <div className="min-h-screen flex items-center justify-center bg-gray-100">

   <div className="bg-white p-8 rounded-xl shadow-lg w-96">

    <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
     Login
    </h2>

    <input
     className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
     placeholder="Email"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input
     type="password"
     className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
     placeholder="Password"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button
     onClick={login}
     className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
    >
     Login
    </button>
   <button
     onClick={()=>{
        navigator("/register")
     }}
     className="w-full mt-2 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
    >
     Register
    </button>


   </div>

  
  </div>
 )
}