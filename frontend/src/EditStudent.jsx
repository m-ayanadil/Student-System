import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getstudents, updateStudent } from './api/api'

function EditStudent() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formdata, setFormData] = useState({
    name: '',
    age: '',
    course: ''
  })

  const [message, setMessage] = useState("")

  const loadStudent = async () => {
    const data = await getstudents()

    if (data.students) {
      const student = data.students.find((item) => item.id == id)

      if (student) {
        setFormData({
          name: student.name,
          age: student.age,
          course: student.course
        })
      } else {
        setMessage("Student not found.")
      }
    }
  }

  useEffect(() => {
    loadStudent()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const accessToken = localStorage.getItem('access')

    if (!accessToken) {
      localStorage.removeItem('access')
      localStorage.removeItem('refresh')
      navigate('/login')
      return
    }

    const data = await updateStudent(id, formdata)

    if (data.message) {
      navigate('/students')
    } else {
      setMessage("Something went wrong. Student not updated.")
    }
  }

  return (
    <div className="min-h-[80vh] bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Edit Student
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Update student information below.
        </p>

        {message && (
          <p className="bg-red-100 text-red-600 px-4 py-2 rounded-lg mb-4 text-center">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Student name..."
            value={formdata.name}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="age"
            placeholder="Student age..."
            value={formdata.age}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            name="course"
            placeholder="Student course..."
            value={formdata.course}
            onChange={handleChange}
            className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Update Student
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditStudent