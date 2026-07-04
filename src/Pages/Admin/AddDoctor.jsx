import React, { useContext, useState } from 'react'
import profile from '..//../assets/profile.png'
import { toast } from 'react-toastify';
import { AdminContext } from '../../Context/AdminContext';
import axios from 'axios';

const AddDoctor = () => {

    const { backendUrl, adminToken } = useContext(AdminContext);

    const [docImage, setDocImage] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [experience, setExperience] = useState('1');
    const [fees, setFees] = useState('');
    const [speciality, setSpecilaity] = useState('General Physician');
    const [education, setEducation] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');
    const [city, setCity] = useState('');
    const [stateName, setStateName] = useState('');
    const [zip, setZip] = useState('');
    const [about, setAbout] = useState('');

    const onSubmitHandler = async (event) => {


        event.preventDefault();
        try {
            if (!docImage) {
                return toast.error("please upload doctor image")
            }
            const formData = new FormData()
            formData.append('image', docImage)
            formData.append('name', name)
            formData.append('email', email)
            formData.append('password', password)
            formData.append('experience', experience)
            formData.append('fees', Number(fees))
            formData.append('speciality', speciality)
            formData.append('degree', education)
            formData.append('address', JSON.stringify(
                {
                    lane1: address1,
                    lane2: address2,
                    city: city,
                    state: stateName,
                    zip: Number(zip)
                }))

            formData.append('about', about)
            formData.forEach((value, key) => {
                console.log(`${key} : ${value}`);
            })

            const { data } = await axios.post(backendUrl + '/api/admin/add-doctor', formData, {
                headers: {
                    atoken: adminToken
                }
            })
            if (data.success) {
                toast.success(data.message)
                    setDocImage(false);
                    setName('');
                    setEmail('');
                    setPassword('');
                    setExperience('1');
                    setFees('');
                    setSpecilaity('General Physician');
                    setEducation('');
                    setAddress1('');
                    setAddress2('');
                    setCity('');
                    setStateName('');
                    setZip('');
                    setAbout('');

            } else {
                console.log(data.message)
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }


    return (
        <form onSubmit={onSubmitHandler} className='m-5 w-full '>
            <h1 className='text-white mb-3 font-medium text-2xl'>Add Doctor</h1>

            <div className=' bg-whte p-8 border-2 w-full max-w-4xl max-h-[80vh] mt-5 rounded-lg overflow-y-scroll gap-10  shadow-red-900 shadow-2xl'>

                <div className='flex items-center gap-4  '>
                    <label htmlFor='doc-img' >
                        <img className=' bg-white h-[60px] cursor-pointer rounded-full border-2 border-red-950' src={docImage ? URL.createObjectURL(docImage) : profile} alt='upload image' />
                    </label>
                    <input onChange={(e) => setDocImage(e.target.files[0])} type='file' hidden id='doc-img' />
                    <p className='text-white'>Upload  <br />Doctor Image </p>
                </div>
                <div className='flex flex-col lg:flex-row gap-10 items-start'>
                    <div className='flex lg:flex-1 flex-col w-full gap-4 mt-4'>
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className=' text-white'> Doctor Name</p>
                            <input onChange={(e) => setName(e.target.value)} value={name} className=' px-3  py-2' type='text' placeholder='name' required />
                        </div>
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className=' text-white' >Doctor Email</p>
                            <input onChange={(e) => setEmail(e.target.value)} value={email} className='  px-3  py-2' type='email' placeholder='email' required />
                        </div >
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className=' text-white' >Doctor Password</p>
                            <input onChange={(e) => setPassword(e.target.value)} value={password} className='  px-3  py-2' type='Password' placeholder='password' required />
                        </div>
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className=' text-white' >Experience</p>
                            <select onChange={(e) => setExperience(e.target.value)} value={experience} className=' text-gray-500  py-2 px-3' name='' id=''>
                                <option value='1'>1</option>
                                <option value='2'>2</option>
                                <option value='3'>3</option>
                                <option value='4'>4</option>
                                <option value='5'>5</option>
                                <option value='6'>6</option>
                                <option value='7'>7</option>
                            </select>
                        </div>
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className=' text-white' >Fees</p>
                            <input onChange={(e) => setFees(e.target.value)} value={fees} className='   px-3  py-2' type='number' placeholder='fees' required />
                        </div>
                    </div>
                    <div className='flex lg:flex-1 flex-col w-full gap-4 mt-4'>
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className=' text-white'>speciality</p>
                            <select onChange={(e) => setSpecilaity(e.target.value)} value={speciality} className=' text-gray-500  px-3  py-2' name='' id=''>
                                <option value='Cardiologist'>Cardiologist</option>
                                <option value='Dermatologist'>Dermatologist</option>
                                <option value='Pediatrician'>Pediatrician</option>
                                <option value='Orthopedic Surgeon'>Orthopedic Surgeon</option>
                                <option value='Neurologist'>Neurologist</option>
                                <option value='Gynecologist'>Gynecologist</option>
                                <option value='ENT Specialist'>ENT Specialist</option>
                                <option value='Ophthalmologist'>Ophthalmologist</option>
                                <option value='Psychiatrist'>Psychiatrist</option>
                                <option value='Gastroenterologist'>Gastroenterologist</option>
                                <option value='Physician'>General Physician</option>
                            </select>
                        </div>
                        <div className=' flex flex-col flex-1  gap-1'>
                            <p className='text-white'>Education</p>
                            <input onChange={(e) => setEducation(e.target.value)} value={education} className='  px-3  py-2' type='text' placeholder='Education ' required />
                        </div>
                        <div className=''>
                            <p className='text-white mt-1'>Address</p>
                            <div className='flex flex-row gap-2'>
                                <input onChange={(e) => setAddress1(e.target.value)} value={address1} className='w-full   px-3  py-2' type='text' placeholder='address 1' required />
                                <input onChange={(e) => setAddress2(e.target.value)} value={address2} className=' w-full   px-3  py-2' type='text' placeholder='address 2' required />
                            </div>
                            <div className='flex flex-row gap-2 mt-4'>
                                <input onChange={(e) => setCity(e.target.value)} value={city} className='w-full   px-3  py-2' type='text' placeholder='city' required />
                                <input onChange={(e) => setStateName(e.target.value)} value={stateName} className=' w-full   px-3  py-2' type='text' placeholder='state name' required />
                                <input onChange={(e) => setZip(e.target.value)} value={zip} className=' w-full   px-3  py-2' type='text' placeholder='zip' required />
                            </div>

                        </div>
                    </div>
                </div>
                <div className='w-full mt-2'>
                    <p className='text-white font-bold text-xl mb-2'>About Doctor</p>
                    <textarea onChange={(e) => setAbout(e.target.value)} value={about} className='w-full' placeholder='about doctor ' rows={5} required />
                </div>
                <button type='submit' className='border-2 border-white rounded-full  p-2 mt-2 text-white hover:bg-white hover:text-red-900'> Add doctor</button>

            </div>
            <div>
            </div>
        </form>
    )
}

export default AddDoctor
