import { Router } from "express";
import { bookAppointment, cancleAppontment, getProfile, listAppontments, login, markPaid, payment, registerUser, updateProfile } from "../controller/user.controller.js";
import { authUser } from "../middleware/authUser.js";
import upload from "../middleware/multer.js";

const userRoute=Router()
userRoute.post('/register',registerUser)
userRoute.post('/login',login)
userRoute.get('/get-profile',authUser,getProfile)
userRoute.post('/update-profile',upload.single('image'),authUser,updateProfile)
userRoute.post('/book-appointment',authUser,bookAppointment)
userRoute.get('/appointments',authUser,listAppontments)
userRoute.post('/cancle',authUser,cancleAppontment)
userRoute.post('/payment-stripe',authUser,payment)
userRoute.post('/mark-paid',authUser,markPaid)
export default userRoute