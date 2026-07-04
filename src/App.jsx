 import React, { useContext } from 'react'
 import { AdminContext } from './Context/AdminContext'
import Login from './Pages/Login'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Doctorlist from './Pages/Admin/Doctorlist';
import AddDoctor from './Pages/Admin/AddDoctor';
import AllApointment from './Pages/Admin/AllApointment';
import Dashboard from './Pages/Admin/Dashboard';

 
 function App() {
  const {adminToken} = useContext(AdminContext)
   return adminToken ? (
     <div className='bg-red-900'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <Routes>
          <Route path='/' element={<></>} />
          <Route path='/Dashboard' element={<Dashboard />} />
          <Route path='/AllApointment' element={<AllApointment />} />
          <Route path='/AddDoctor' element={<AddDoctor />} />
          <Route path='/DoctorList' element={<Doctorlist />} />

        </Routes>
      </div>
        
     </div>
   ) :( 
    <>
      <Login />
      <ToastContainer />
    </>
   )
 }
 
 export default App
 