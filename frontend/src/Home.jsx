import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Student Management System
      </h1>

      <p className="text-gray-600 mb-8 text-lg">
        Manage students easily with DRF & React
      </p>

      <div className="flex gap-4">
        <Link to="/students" className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          View Students
        </Link>

        <Link to="/login" className="bg-gray-800 text-white px-5 py-2 rounded-lg">
          Login
        </Link>

        <Link to="/register" className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg">
          Register
        </Link>
      </div>
    </div>
  )
}

export default Home