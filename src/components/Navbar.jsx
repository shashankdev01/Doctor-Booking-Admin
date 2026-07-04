import React from 'react'
import { useContext } from 'react'
import logo from '..//assets/title-logo.svg'
import { AdminContext } from '../Context/AdminContext'
import { useNavigate } from 'react-router-dom'


const Navbar = () => {

 const {adminToken, setAdminToken} = useContext(AdminContext);
 const navigate = useNavigate()
 const logoutHandle = () => {
    navigate('/')
    adminToken && localStorage.removeItem('adminToken')
    adminToken && setAdminToken('');

 }

  return (
    <div className='items-center mb-2 p-2'>
         <div className='flex flex-row justify-between items-center  mx-4  border-2 rounded-full border-white'>
        <div className='flex items-center  mx-4'>
            <img src={logo} className='h-[60px] w-[60px]' />
            <div>
                 <p className='text-white font-bold '>FindMyDoctor </p> 
                 <p className='text-white   font-extrabold  '>{adminToken ? 'Admin Pannel' : 'Doctor Pannel'}</p>
            </div>
           
        </div>
         
        <div className='items-center mx-4'> 
            <button onClick={logoutHandle} className='  text-white border-2 hover:bg-red-900 hover:white border-white rounded-full py-1 px-4'>LogOut</button>
        </div>
 

      </div>
     
       
    </div>
  )
}

export default Navbar
