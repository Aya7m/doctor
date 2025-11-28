import validator from 'validator'
import bcrypt from 'bcrypt'
import{v2 as cloudinary} from 'cloudinary'
import jwt from 'jsonwebtoken'

import { Doctor } from '../models/doctor.js'
import { Appointment } from '../models/appointment.js'
import { User } from '../models/user.js'

// add doctor

export const addDoctor=async(req,res)=>{
    try {
        
        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;

        const imageFile=req.file;

        if(!name||!email||!password||!speciality||!degree||!experience||!about||!fees||!address){
            return res.json({success:false,message:'all fields are required ...'})
        }
        // validated email format
        if(!validator.isEmail(email)){
            return res.json({success:false,message:'please enter avlid email'})
        }

        if(password.length<6){
            return res.json({success:false,message:'please enter strong password...'})
        }
        // hash password
        const salt=await bcrypt.genSalt(12)
        const hashPassword=await bcrypt.hash(password,salt)

        // upload image to cloudinary

        if (!imageFile) {
           return res.json({success:false, message:"image is required"})
        }

        const imageUpload=await cloudinary.uploader.upload(imageFile.path,{resource_type:"image"})
        const imageUrl=imageUpload.secure_url;

        const doctorData={
            name,
            email,
            password:hashPassword,
            speciality,
            degree,
            experience,
            image:imageUrl,
            address:JSON.parse(address),
            fees,
            about,
            date:Date.now()

        }

        const newDoctor=new Doctor(doctorData)
        await newDoctor.save()
        res.json({success:true,message:'doctor is added'})



    } catch (error) {
          res.json({success:false,message:error.message})
        
    }

}

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Email from env:", process.env.ADMIN_EMAIL);
    console.log("Password from env:", process.env.ADMIN_PASSWORD);

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(
  { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },
  process.env.JWT_SECRET
);


      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "invalid credentials .." });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// get all doctors
export const getDoctors=async(req,res)=>{
  try {
    
    const doctors=await Doctor.find({}).select('-password')
    res.json({success:true,doctors})
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}

// get all appontments
export const getAllAppontmentsAdmin=async(req,res)=>{
  try {
    
    const appontments=await Appointment.find({})
    res.json({success:true,appontments})
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}
// cancle appontment for admin

export const cancleAppontmentByAdmin=async(req,res)=>{
  try {
    
    
    const {appontmentId}=req.body
    const appointmentData=await Appointment.findById(appontmentId)

    

    await Appointment.findByIdAndUpdate(appontmentId,{cancelled:true})

    const{docId,slotDate,slotTime}=appointmentData
    const doctorData=await Doctor.findById(docId)
    let slots_booked=doctorData.slots_booked
    slots_booked[slotDate]=slots_booked[slotDate].filter(e=>e!==slotTime)

    await Doctor.findByIdAndUpdate(docId,{slots_booked})
    res.json({success:true,message:'appontiment cancled'})
  } catch (error) {
    res.json({success:false,message:error.message})
  }
}


// dashboard for adminpanal
export const dashboard=async(req,res)=>{
  try {
    const doctors=await Doctor.find({})
    const users=await User.find({})
    const appoientments=await Appointment.find({})
    const dashboardData={
      doctors:doctors.length,
      appoientments:appoientments.length,
      patients:users.length,
      latestAppontments:appoientments.reverse().slice(0,5)
    }
    
    res.json({success:true,dashboardData})
  } catch (error) {
    res.json({success:false,message:error.message})
  }
}