import React from 'react'
import { assets } from '../assets/assets_admin/assets'
import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import {useNavigate} from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'

const Navbar = () => {
    const{token,setToken}=useContext(AdminContext)
    const{dtoken, setDtoken}=useContext(DoctorContext)

    const navigate=useNavigate()
    const logout=async()=>{
        navigate('/')
        token && setToken('')
        token && localStorage.removeItem('token')
        dtoken && setDtoken('')
        dtoken &&localStorage.removeItem('dtoken')
    }
  return (
    <div className='flex justify-between items-center px-4 sm:px-10 border-b py-3 bg-white'>
        <div className='flex items-center gap-5'>
            <img src={assets.admin_logo} alt="admin" className='w-36 sm:w-40 cursor-pointer' />
            <p className='px-3 py-1.5 border rounded-full'>{token?'Admin':"Doctor"}</p>
        </div>
        <button onClick={logout} className='bg-indigo-600 text-white text-sm px-10 py-2 rounded-full cursor-pointer'>
            Logout
        </button>
    </div>
  )
}

export default Navbar