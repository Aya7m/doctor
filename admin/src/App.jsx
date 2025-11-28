import React from 'react'
import Login from './pages/Login'
import {Toaster} from 'react-hot-toast'
import { useContext } from 'react'
import { AdminContext } from './context/AdminContext'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import {Routes,Route} from 'react-router-dom'
import AddDoctor from './pages/admin/AddDoctor'
import DoctorList from './pages/admin/DoctorList'
import Dashboard from './pages/admin/Dashboard'
import Appointments from './pages/admin/Appointments'
import { DoctorContext } from './context/DoctorContext'
import DoctorAppontments from '../doctors/DoctorAppontments'
import DoctorDashboard from '../doctors/DoctorDashboard'
import DoctorProfile from '../doctors/DoctorProfile'

const App = () => {
  const{token}=useContext(AdminContext)
  const{dtoken}=useContext(DoctorContext)
  return token ||dtoken?(
    <div className='bg-indigo-50'>
      <Toaster/>
      <Navbar/>
      <div className='flex items-start'>
        <Sidebar/>
        <Routes>
          {/* admin routes */}
          <Route path='/' element={<></>}/>
          <Route path='/add-doctor' element={<AddDoctor/>}/>
          <Route path='/list-doctors' element={<DoctorList/>}/>
          <Route path='/admin-dashboard' element={<Dashboard/>}/>
          <Route path='/all-appointments' element={<Appointments/>}/>

          {/* doctor routes */}
          <Route path='/doctor-appontments' element={<DoctorAppontments/>}/>
          <Route path='/doctor-dashboard' element={<DoctorDashboard/>}/>
          <Route path='/doctor-profile' element={<DoctorProfile/>}/>

        </Routes>
      </div>
     
    </div>
  ):(
   <>
    <Toaster/>
     <Login/>
   </>
  )
}

export default App