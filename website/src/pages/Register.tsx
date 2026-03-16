import { useState } from "react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

export default function Register(){

 const [form,setForm]=useState({
  name:"",
  email:"",
  password:"",
  role:"USER"
 })
 const navigator = useNavigate();
 const register = async()=>{

  const res = await api.post("/auth/register",form)

  localStorage.setItem("token",res.data.token)
  localStorage.setItem("role",res.data.role)

  navigator("/dashboard")
 }

 return(
  <div className="min-h-screen flex items-center justify-center bg-gray-100">

   <div className="bg-white p-8 rounded-xl shadow-lg w-96">

    <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
     Register
    </h2>

    <input
     className="w-full p-3 border rounded mb-4"
     placeholder="Name"
     onChange={(e)=>setForm({...form,name:e.target.value})}
    />

    <input
     className="w-full p-3 border rounded mb-4"
     placeholder="Email"
     onChange={(e)=>setForm({...form,email:e.target.value})}
    />

    <input
     type="password"
     className="w-full p-3 border rounded mb-4"
     placeholder="Password"
     onChange={(e)=>setForm({...form,password:e.target.value})}
    />

    <select
     className="w-full p-3 border rounded mb-4"
     onChange={(e)=>setForm({...form,role:e.target.value})}
    >
     <option value="USER">USER</option>
     <option value="ADMIN">ADMIN</option>
    </select>

    <button
     onClick={register}
     className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
    >
     Register
    </button>


    <button
     onClick={()=>{
        navigator("/")
     }}
     className="w-full mt-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
    >
     Login
    </button>
   </div>

  

  </div>
 )
}