import React, { useContext } from "react";
import { AdminContext } from "../../Context/AdminContext";

const Dashboard = () => {
  const {
    doctors = [],
    appointments = [],
    patients = [],
  } = useContext(AdminContext);

  const totalRevenue = appointments.reduce(
    (sum, item) => sum + (item.amount || 0),
    0
  );

  return (
    <div className="p-6 w-full">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="bg-white rounded-xl shadow-md p-6 border">
          <p className="text-gray-500 text-sm">Total Doctors</p>
          <h2 className="text-3xl font-bold mt-2">
            {doctors.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border">
          <p className="text-gray-500 text-sm">Total Patients</p>
          <h2 className="text-3xl font-bold mt-2">
            {patients.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border">
          <p className="text-gray-500 text-sm">Appointments</p>
          <h2 className="text-3xl font-bold mt-2">
            {appointments.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border">
          <p className="text-gray-500 text-sm">Revenue</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalRevenue}
          </h2>
        </div>

      </div>

      {/* Latest Appointments */}
      <div className="bg-white mt-8 rounded-xl shadow-md border">

        <div className="p-5 border-b">
          <h2 className="text-xl font-semibold">
            Latest 5 Appointments
          </h2>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Patient</th>
                <th className="p-4 text-left">Doctor</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Time</th>
                <th className="p-4 text-left">Fee</th>
              </tr>
            </thead>

            <tbody>

              {appointments
                .slice(0, 5)
                .map((item) => (
                  <tr
                    key={item._id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4">
                      {item.userData?.name}
                    </td>

                    <td className="p-4">
                      {item.docData?.name}
                    </td>

                    <td className="p-4">
                      {item.slotDate}
                    </td>

                    <td className="p-4">
                      {item.slotTime}
                    </td>

                    <td className="p-4 font-medium">
                      ₹{item.amount}
                    </td>
                  </tr>
                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;