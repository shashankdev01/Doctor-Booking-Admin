import React, { useState, useContext } from 'react'
import { AdminContext } from '../Context/AdminContext'

import axios from 'axios'
import { toast } from 'react-toastify';

function Login  () {
    const [state, setState] = useState('Admin')
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');
    const {setAdminToken, backendUrl} = useContext(AdminContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {
            if(state === 'Admin') {
                const {data} = await axios.post(backendUrl + '/api/admin/admin-login',{email,password} )
                if(data.success) {
                    localStorage.setItem('adminToken',data.token)
                    setAdminToken(data.token)
                }
                else {
                    toast.error(data.message)
                }
            } else {
                 
            }
        } catch (error) {
            

        }

    }
  return (
    <div className='min-h-[90vh] flex items-center justify-center'>
      <form onSubmit={onSubmitHandler} className='border-4 border-red-900 rounded-xl p-4  shadow-red-900 shadow-2xl'>
            <div className='flex flex-col gap-4 p-4 w-[350px] shadow-red-700 shadow-2xl'>
                <h1 className='text-center font-bold text-2xl p-2 shadow-red-900 shadow-2xl  text-red-900'><span className='text-red-900'>{state}</span> LogIn</h1>
                <hr className='border-1 border-red-900  ' />
                <div className='flex-col shadow-red-900 shadow-2xl '>
                    <p className='text-red-900 text-xsl'>Email:</p>
                    <input onChange={(e) =>setEmail(e.target.value)} value={email} className='p-1 border-2 border-red-900 w-full ' type='text' />
                </div>
                <div className='gap-2 shadow-red-900 shadow-2xl'>
                    <p className='text-red-900 text-xsl'>Password:</p>
                    <input onChange={(e) => setPassword(e.target.value)} value={password} className='p-1 border-2 border-red-900 w-full  ' type='password' />
                </div>
                 
                <button className='hover:bg-red-900 hover:text-white text-red-900 border-2 border-red-900 text-l mt-4 rounded-full '>LogIn</button>
                {
                    state === 'Admin' ? <p className='text-center font-bold text-red-900'>Doctor LogIn ? <span onClick={() => setState('Doctor')} className='hover:text-blue-900 cursor-pointer underline'>Click here</span></p>
                    : <p className='text-center font-bold text-red-900'>Admin LogIn ? <span onClick={() => setState('Admin')} className='hover:text-blue-900 cursor-pointer underline'>Click here</span></p>
                }
            </div>
      </form>
    </div>
  )
}

export default Login
