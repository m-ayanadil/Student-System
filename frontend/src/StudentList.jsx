import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getstudents } from './api/api'

function StudentList() {
  const [students, setStudents] = useState([])
  const navigate = useNavigate()

  const loadStudents = async () => {
    const data = await getstudents()

    if (data.students) {
      setStudents(data.students)
    } else {
      setStudents([])
    }
  }

  useEffect(()=>{
    loadStudents()
  }, [])

  const handlelogout = ()=>{
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  const handleEdit = (id) => {
    navigate(`/students/edit/${id}`)
  }
  const handleDelete = (id) => {
    navigate(`/students/delete/${id}`)
  }

return (
  <div className="min-h-[80vh] bg-gray-100 px-6 py-10">
    <div className="max-w-6xl mx-auto">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Students List
          </h1>
          <p className="text-gray-600 mt-2">
            View, edit and manage all registered students.
          </p>
        </div>

        <button
          onClick={() => navigate('/students/add')}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Student
        </button>
      </div>

      {students.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            No Students Found
          </h2>
          <p className="text-gray-500 mt-2">
            Students will appear here after you add them.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {students.map((student) => (
            <div
              key={student.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {student.name}
              </h2>

              <p className="text-gray-600">
                <span className="font-semibold">Age:</span> {student.age}
              </p>

              <p className="text-gray-600">
                <span className="font-semibold">Course:</span> {student.course}
              </p>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => handleEdit(student.id)}
                  className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(student.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  </div>
)
}

export default StudentList