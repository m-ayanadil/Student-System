import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { deleteStudent } from './api/api'

function DeleteStudent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [message, setMessage] = useState("")

  const handleDelete = async () => {
    const accessToken = localStorage.getItem('access')

    if (!accessToken) {
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
      navigate('/login')
      return
    }

    const data = await deleteStudent(id)

    if (data.message) {
      navigate('/students')
    } else {
      setMessage("Something went wrong. Student not deleted.")
    }
  }

  const handleCancel = () => {
    navigate('/students')
  }

  return (
    <div className="min-h-[80vh] bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Delete Student
        </h1>

        <p className="text-gray-600 mb-6">
          Are you sure you want to delete this student?
        </p>

        {message && (
          <p className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4">
            {message}
          </p>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleCancel}
            className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteStudent