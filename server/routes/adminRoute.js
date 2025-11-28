import { Router } from "express";
import upload from "../middleware/multer.js";
import { addDoctor, adminLogin, cancleAppontmentByAdmin, dashboard, getAllAppontmentsAdmin, getDoctors } from "../controller/admin.controller.js";
import { authAdmin } from "../middleware/authAdmin.js";
import { changeAvalibility } from "../controller/doctor.controller.js";

const adminRoute=Router()
adminRoute.post('/add-doctor',upload.single('image'),authAdmin,addDoctor)
adminRoute.post('/login',adminLogin)
adminRoute.post('/all-doctors',authAdmin,getDoctors)
adminRoute.post('/change-availibility',authAdmin,changeAvalibility)
adminRoute.get('/get-appontments',authAdmin,getAllAppontmentsAdmin)
adminRoute.post('/cancle-appontment',authAdmin,cancleAppontmentByAdmin)
adminRoute.get('/dashboard',authAdmin,dashboard)
export default adminRoute