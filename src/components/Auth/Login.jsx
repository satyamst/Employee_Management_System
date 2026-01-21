import React, { useState } from 'react'

function Login({handleLogin}) {


  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const submitHandler = (e) => {
    e.preventDefault()

    handleLogin(email,password)
    setemail('')
    setpassword('')
  }


  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-r from-blue-800 via-purple-1000 to-pink-800">
      <div className="border-2 rounded-xl border-emerald-600 p-20">
        <form onSubmit={(e) => submitHandler(e)} className="flex flex-col items-center justify-center">
          
          <input
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-gray-400"
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-gray-400 mt-8"
            type="password"
            placeholder="Enter your password"
            required
          />

          <button className="mt-5 text-white bg-emerald-600 text-xl py-3 px-5 rounded-full">
            Log in
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login
