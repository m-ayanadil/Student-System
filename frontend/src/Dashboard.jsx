import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getdashboard } from './api/api'

function Dashboard() {

  const [user , setUser] = useState(null)
  const navigate = useNavigate()
  
  const loaddata = async () => {
    const accessToken = localStorage.getItem('access')

    if (!accessToken) {
      navigate('/login')
      return;
    };

    const data = await getdashboard()

    if (data.detail) {
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
      navigate('/login')
    } else {
      setUser(data)
    }
  }

  useEffect(()=>{
    loaddata()
  }, [])

  const handleLogout = () => {
  localStorage.removeItem('access')
  localStorage.removeItem('refresh')
  navigate('/login')
}

return (
  <div className="min-h-[80vh] bg-gray-100 px-6 py-10">
    <div className="max-w-5xl mx-auto">
      
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-2">
              Welcome back, {user ? user.username : 'User'} 👋
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

      {user && (
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Username</h3>
            <p className="text-xl font-semibold text-gray-800">{user.username}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Email</h3>
            <p className="text-xl font-semibold text-gray-800">{user.email}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">User ID</h3>
            <p className="text-xl font-semibold text-gray-800">{user.id}</p>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Total Students</h3>
          <p className="text-3xl font-bold mt-2">Manage</p>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Account Status</h3>
          <p className="text-3xl font-bold mt-2">Active</p>
        </div>

        <div className="bg-gray-900 text-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Security</h3>
          <p className="text-3xl font-bold mt-2">JWT</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Quick Actions
        </h2>

        <div className="flex gap-4">
          <Link
            to="/students"
            className="bg-gray-900 text-white px-5 py-3 rounded-lg hover:bg-gray-800"
          >
            View Students
          </Link>

          <Link
            to="/students/add"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            Add Student
          </Link>
        </div>
      </div>

    </div>
  </div>
)
}

export default Dashboard