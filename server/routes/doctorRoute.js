import { Router } from "express";
import { allDoctorList, appontmentCancled, appontmentComplated, dashboardDoctor, getDoctorAppontments, getDoctorProfile, loginDoctor, updateDoctorProfile } from "../controller/doctor.controller.js";
import { authDoctor } from "../middleware/authDoctor.js";

const doctorRoute=Router()

doctorRoute.get('/list',allDoctorList)
doctorRoute.post('/login',loginDoctor)
doctorRoute.get('/appontments',authDoctor,getDoctorAppontments)
doctorRoute.post('/appontment-canclled',authDoctor,appontmentCancled)
doctorRoute.post('/appontment-complete',authDoctor,appontmentComplated)
doctorRoute.get('/dashboard',authDoctor,dashboardDoctor)
doctorRoute.get('/profile',authDoctor,getDoctorProfile)
doctorRoute.post('/update-profile',authDoctor,updateDoctorProfile)
export default doctorRoute