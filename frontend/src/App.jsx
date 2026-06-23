import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './Home'
import AddStudent from './AddStudent'
import Register from './Register'
import Login from './Login'
import Dashboard from './Dashboard'
import StudentList from './StudentList'
import EditStudent from './EditStudent'
import DeleteStudent from './DeleteStudent'

function App() {
  return (
    <>
    <div>

      <Navbar />

      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/students' element={<StudentList />} />
        <Route path='/students/add' element={<AddStudent />} />
        <Route path='/students/edit/:id' element={<EditStudent />} />
        <Route path='/students/delete/:id' element={<DeleteStudent />} />
      </Routes>

    </div>
    </>
  )
}

export default App
