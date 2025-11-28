import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Contect from './pages/Contect'
import About from './pages/About'
import Login from './pages/Login'
import ProfilePage from './pages/ProfilePage'
import MyAppontements from './pages/MyAppontements'
import Appontment from './pages/Appontment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {Toaster} from 'react-hot-toast'

const App = () => {
  return (
   <>
   <Toaster/>
   <Navbar/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/doctors' element={<Doctors/>}/>
    <Route path='/doctors/:speciality' element={<Doctors/>}/>
    <Route path='/contact' element={<Contect/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/profile' element={<ProfilePage/>}/>
    <Route path='/myappontements' element={<MyAppontements/>}/>
    <Route path='/appontement/:docId' element={<Appontment/>}/>
   </Routes>
   <Footer/>
   </>
  )
}

export default App