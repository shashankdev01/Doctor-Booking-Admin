import React, { useContext } from 'react'
import { AdminContext } from '../Context/AdminContext'
import { NavLink } from 'react-router-dom'
import { IoPersonAdd } from "react-icons/io5";
import { MdDashboardCustomize } from "react-icons/md";
import { MdGroupAdd } from "react-icons/md";
import { useState } from 'react';
import { SlCalender } from "react-icons/sl";
import { FiAlignRight } from "react-icons/fi";

const Sidebar = () => {

    const { adminToken } = useContext(AdminContext)
    const [sidebar, setSidebar] = useState(false)

    return (
      
         
         <div className=' sm:block hidden min-h-screen border-r-2 border-y-x-2 border-white '>
            {
                adminToken &&
                <ul className=''>
                    {/* dashboard */}
                    <NavLink to={'/Dashboard'} className={({isActive}) => ` flex flex-row items-center text-l gap-2 p-2 mx-8 mt-8 ${isActive ? 'border-white border-2 rounded-full' : ''}`} >
                        
                            <MdDashboardCustomize className='text-white font-extrabold' />
                            <p className='text-white'> DashBoard</p>
                    </NavLink>
                    {/* All Apointment  */}
                    <NavLink to={'/AllApointment'} className={({isActive}) => ` flex flex-row items-center text-l gap-2 p-2 mx-8 mt-8 ${isActive ? 'border-white border-2 rounded-full' : ''}`} >
                      
                            <SlCalender className='text-white font-bold' />
                            <p className='text-white'> Apointment </p>
                    </NavLink>
                    {/* Add DOctor */}
                    <NavLink to={'/AddDoctor'} className={({isActive}) => ` flex flex-row items-center text-l gap-2 p-2 mx-8 mt-8 ${isActive ? 'border-white border-2 rounded-full' : ''}`} >
                        
                            <IoPersonAdd className='text-white font-bold' />
                            <p className='text-white'> AddDoctor</p>
                    </NavLink>
                    {/* Doctor List */}
                    <NavLink to={'/DoctorList'} className={({isActive}) => ` flex flex-row items-center text-l gap-2 p-2 mx-8 mt-8 ${isActive ? 'border-white border-2 rounded-full' : ''}`} >
                        
                            <MdGroupAdd className='text-white font-bold' />
                            <p className='text-white'> Doctor List</p>
                    </NavLink>
                </ul>
            }
        </div>
       
        
    )
}

export default Sidebar
