import { createContext } from "react";
import { useState } from "react";
import axios from 'axios';
import { toast } from "react-toastify";
export const AdminContext = createContext()

const AdminContextProvider = (props) => {
    const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken')?localStorage.getItem('adminToken'): '' )
    const [doctors, setDoctors] = useState([])
    const [appointments,setAppointment] = useState([])
   const [dashData, setDashData] = useState([])
    const backendUrl = import.meta.env.VITE_BACKEND_URL 
    const getAllDoctors = async () => {
        try {
               const {data} = await axios.post(backendUrl + '/api/admin/all-doctors', {} , {headers:{aToken:adminToken}})
               if(data.success) {
                setDoctors(data.doctors)
                console.log(data.doctors);
               } else {
                toast.error(data.message)
               }
                } catch (error) {
                        toast.error(error.message);
                }
             }

            //  function to get app- apointment 

    const getAllApointment = async () => {
    try {
        console.log("Calling API...");

        const { data } = await axios.get(
            backendUrl + '/api/admin/all-apointment',
            { headers: { aToken: adminToken } }
        );

        console.log("Response:", data);

        setAppointment(data.appointments);

    } catch (error) {
        console.log(error);
        toast.error(error.message);
    }
}
            
    const changeAvailabilty = async (docId) => {
        try {

            const {data} = await axios.post(backendUrl + '/api/admin/check-Availability', {docId} , {headers:{aToken:adminToken}})
                if(data.success) {
                    toast.success(data.message)
                    getAllDoctors()
                } else {
                    toast.error(data.message)
                }
        } catch (error) {
                toast.error(error.message);
        }
    }

    const getDashboardData = async () => {
            try {
                const {data} = await axios.get(backendUrl + '/api/admin/cancel-appointment')
                if(data.success) {
                    setDashData(data.dashData)
                }
                else{
                     toast.error(data.message)
                }
            } catch (error) {
                toast.error(error.message);
            }
    }

    const value = {
        adminToken,setAdminToken,
        backendUrl,
        doctors,
        getAllDoctors,
        appointments,setAppointment,getAllApointment,
        changeAvailabilty
    }

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider;