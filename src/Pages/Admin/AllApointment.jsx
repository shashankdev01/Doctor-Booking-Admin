import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../Context/AdminContext'
import { useEffect } from 'react';
import { AppContext } from '../../Context/AppContext';

const AllApointment = () => {
  const { appointments, getAllApointment, adminToken } = useContext(AdminContext);
   

  useEffect(() => {

    if (adminToken) {
      getAllApointment()
    }
  }, [adminToken])


  return (
    <div className="w-full p-6">
  <h2 className="text-2xl text-white font-semibold mb-6">
    All Appointments
  </h2>

  <div className="bg-white rounded-lg shadow overflow-y-scroll max-h-[80vh]">
    <table className="w-full">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-3 text-left">#</th>
          <th className="p-3 text-left">Patient ID</th>
          <th className="p-3 text-left">Patient Name</th>
          <th className="p-3 text-left">Date</th>
          <th className="p-3 text-left">Time</th>
          <th className="p-3 text-left">Doctor</th>
          <th className="p-3 text-left">Fee</th>
          <th className="p-3 text-left">Status</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>

      <tbody>
        {appointments.map((item, index) => (
          <tr
            key={item._id}
            className="border-b hover:bg-gray-50"
          >
            <td className="p-3">{index + 1}</td>

            <td className="p-3">
              {item.userId?.slice(-6)}
            </td>

            <td className="p-3">
              {item.userData?.name}
            </td>

           

            <td className="p-3">
              {item.slotDate}
            </td>

            <td className="p-3">
              {item.slotTime}
            </td>

            <td className="p-3">
              {item.docData?.name}
            </td>

            <td className="p-3">
              ₹{item.amount}
            </td>

            <td className="p-3">
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                Confirmed
              </span>
            </td>

            <td className="p-3 flex gap-2">
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                View
              </button>

              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
  )
}

export default AllApointment
