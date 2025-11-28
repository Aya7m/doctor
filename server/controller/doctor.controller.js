// check avalibility

import { Doctor } from "../models/doctor.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { Appointment } from "../models/appointment.js"

export const changeAvalibility=async(req,res,)=>{
    try {
        
        const{docId}=req.body
        const doctorData=await Doctor.findById(docId)
        await Doctor.findByIdAndUpdate(docId,{available:!doctorData.available})
        res.json({success:true,message:'available changed'})
    } catch (error) {
         res.json({success:true,message:error.message})
    }
}

// get all doctors list
export const allDoctorList=async(req,res)=>{
    try {
        
        const doctors=await Doctor.find({}).select(['-password','-email'])
        res.json({success:true,doctors})
    } catch (error) {
         res.json({success:true,message:error.message})
    }
}

// login doctor
export const loginDoctor=async(req,res)=>{
    try {
        
        const{email,password}=req.body
        const isExist=await Doctor.findOne({email})
        if(!isExist){
            return res.json({success:false,message:'invalid cridiental'})
        }

        const match=await bcrypt.compare(password,isExist.password)

        if(match){
            const token=jwt.sign({id:isExist._id},process.env.JWT_SECRET,{expiresIn:'10d'})
            res.json({success:true,token})
        }else{
            res.json({success:true,message:'invalid credintail'})
        }

    } catch (error) {
         res.json({success:true,message:error.message})
    }
}

// get all doctor appontment for admin panal
export const getDoctorAppontments=async(req,res)=>{
    try {
        const docId=req.docId
        console.log("Doctor ID from token:", docId); 
        const appontments=await Appointment.find({docId})
         console.log("Appointments found:", appontments); 
        res.json({success:true,appontments})

        
    } catch (error) {
         res.json({success:true,message:error.message})
    }
}

// appontment completed
export const appontmentComplated=async(req,res)=>{
    try {
        
          const docId=req.docId
          const {appontmentId}=req.body
          const appontmentData=await Appointment.findById(appontmentId)
          if(appontmentData &&appontmentData.docId===docId){
            await Appointment.findByIdAndUpdate(appontmentId,{isCompleted:true})
            return res.json({success:true,message:'appontment complated'})
          }else{
            return res.json({success:true,message:'mark fill'})
          }
    } catch (error) {
        return res.json({success:false,message:error.message})
    }
}

// cancle appontment
export const appontmentCancled=async(req,res)=>{
    try {
        
          const docId=req.docId
          const {appontmentId}=req.body
          const appontmentData=await Appointment.findById(appontmentId)
          if(appontmentData &&appontmentData.docId===docId){
            await Appointment.findByIdAndUpdate(appontmentId,{cancelled:true})
            return res.json({success:true,message:'appontment cancled'})
          }else{
            return res.json({success:true,message:'mark fill'})
          }
    } catch (error) {
        return res.json({success:false,message:error.message})
    }
}
// dashboard doctor
export const dashboardDoctor=async(req,res)=>{
    try {
        
        const docId=req.docId
        const appontments=await Appointment.find({docId})
        let earning=0
        appontments.map((item)=>{
            if(item.isCompleted ||item.payment){
                earning+=item.amount
            }
        })

        let patients=[]
        appontments.map((item)=>{
            if(!patients.includes(item.userId)){
                patients.push(item.userId)
            }
        })
        const dashboardData={
            earning,
            appontments:appontments.length,
            patients:patients.length,
            lastAppoientments:appontments.reverse().slice(0,5)
        }
        res.json({success:true,dashboardData})
    } catch (error) {
        return res.json({success:false,message:error.message})
    }
}

// get doctor profile
export const getDoctorProfile=async(req,res)=>{
    try {
         const docId=req.docId
         const profileData=await Doctor.findById(docId).select('-password')
         res.json({success:true,profileData})
    } catch (error) {
         return res.json({success:false,message:error.message})
    }
}

// update Doctor
export const updateDoctorProfile=async(req,res)=>{
    try {
         const docId=req.docId
         const{fees,address,available}=req.body
         await Doctor.findByIdAndUpdate(docId,{fees,address,available})
         res.json({success:true,message:'update profile'})
    } catch (error) {
         return res.json({success:false,message:error.message})
    }
}