import React, { useState } from 'react'
import { registerUser } from './api/api'
import { useNavigate } from 'react-router-dom'

function Register() {
  const [formdata, setFormData] = useState({ username: '', email: '', password: '' })
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = await registerUser(formdata)

    if (data.message) {
      setFormData({ username: '', email: '', password: '' })
      setMessage(data.message)
      navigate('/login')
    } else {
      setMessage("Something Went Wrong!")
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Register Form
        </h1>

        {message && (
          <p className="text-center text-green-600 mb-4">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username..."
            value={formdata.username}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email..."
            value={formdata.email}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password..."
            value={formdata.password}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register