"use client"
import { useState } from "react"
import { supabase } from "../../lib/supabase"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const login = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) alert(error.message)
    else window.location.href = "/dashboard"
  }

  const signup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })
    if (error) alert(error.message)
    else alert("Signup successful")
  }

 return (
  <div className="min-h-screen bg-black text-white flex justify-center items-center">
    <div className="bg-gray-900 p-8 rounded-xl w-[400px] shadow-lg">

      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-3"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-4"
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="flex gap-2">
        <button
          onClick={login}
          className="bg-blue-500 w-full py-2 rounded hover:bg-blue-600"
        >
          Login
        </button>

        <button
          onClick={signup}
          className="bg-green-500 w-full py-2 rounded hover:bg-green-600"
        >
          Signup
        </button>
      </div>

    </div>
  </div>
)
}