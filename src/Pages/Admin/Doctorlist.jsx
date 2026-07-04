import React, { useEffect } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../Context/AdminContext'

const Doctorlist = () => {

  const { adminToken,doctors,getAllDoctors , changeAvailabilty} = useContext(AdminContext)
  useEffect(() => {
    if(adminToken) {
      getAllDoctors()
    }

  },[adminToken])

  
  return (
    <div className='m-6 overflow-y-scroll max-h-[90vh]' >
      <h1 className='text-white text-3xl font-bold'>Doctor list</h1>
      <div className='flex flex-wrap w-full pt-5 gap-y-6 gap-4  '>
        {doctors.map((items,index) => (
          <div className='border border-white max-w-60 rounded-xl overflow-hidden mx-8  hover:scale-105 translate-all cursor-pointer groups p-2' key={index}>
            <img className=' w-full h-48 group:hover:bg-primary' src={items.image}/>
             <hr className='border-1 border-white mt-4  ' />
            
            <div className='p-4  '>
              <p className='text-white'>{items.name}</p>
              <p className='text-white'>{items.speciality}</p>
              <div className='flex flex-row gap-2  '>
                <input onChange={ () => changeAvailabilty(items._id)} type='checkbox' checked={items.available} />
                <p className='text-white'>Available</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default Doctorlist
