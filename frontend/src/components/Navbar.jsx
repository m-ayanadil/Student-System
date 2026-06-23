import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem('access')

  const handlelogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex items-center justify-between">
      <h2 className="text-2xl font-bold">Student System</h2>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/students" className="hover:text-blue-400">Students</Link>

        {!token ? (
          <>
            <Link to="/login" className="hover:text-blue-400">Login</Link>
            <Link to="/register" className="bg-blue-600 px-4 py-2 rounded-lg">
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
            <Link to="/students/add" className="bg-blue-600 px-4 py-2 rounded-lg">
              Add Student
            </Link>
            <button onClick={handlelogout} className="bg-red-600 px-4 py-2 rounded-lg">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar