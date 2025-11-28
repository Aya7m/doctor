 import validator from 'validator'
 import bcrypt from 'bcrypt'
import { User } from '../models/user.js'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import { Doctor } from '../models/doctor.js'
import { Appointment } from '../models/appointment.js'
import stripe from '../config/stripe.js'


// register user

export const registerUser=async(req,res)=>{
    try {
        
        const{name,email,password}=req.body
        if(!name||!email||!password){
          return  res.json({success:false,message:'all field is required ..'})
        }
        if(!validator.isEmail(email)){
             return  res.json({success:false,message:'enter avalid email..'})
        }

        const existingUser = await User.findOne({ email });

if (existingUser) {
  return res.json({ success: false, message: "User already exists" });
}

        if(password.length<6){
             return  res.json({success:false,message:'enter strong password..'})
        }

        const salt=await bcrypt.genSalt(10)
        const hashPassword=await bcrypt.hash(password,salt)

        const userData={
            name,
            email,
            password:hashPassword
        }
        const newUser=await User(userData)
        const user=await newUser.save()
        const token = jwt.sign(
  { id: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);

        res.json({success:true,token})

    } catch (error) {
        res.json({success:false,message:error.message})
    }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// get user profile data
// export const getProfile=async(req,res)=>{
//   try {
    
//     const{userId}=req.body
//     const userData=await User.findById(userId).select('-password')
//     res.json({ 
//   success: true, 
//   userData 
// });

//   } catch (error) {
//     res.json({success:false,message:error.message})
    
//   }
// }

export const getProfile = async (req, res) => {
  try {
    const userData = await User.findById(req.userId).select('-password');

    if (!userData) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({ success: true, userData });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// update userProfile
export const updateProfile=async(req,res)=>{
  try {
    
    const{name,address,gender,phone,dob}=req.body
     const userId = req.userId;
    const imageFile=req.file;

    if(!name ||!address||!gender||!phone||!dob){
      return res.json({success:false,message:'all fields are required'})
    }
    await User.findByIdAndUpdate(userId, {
  name,
  address: JSON.parse(address),
  phone,
  gender,
  dob
});

    if(imageFile){
      // upload image to cloudinary
      const uploadImage=await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
      const imageUrl=uploadImage.secure_url;
      await User.findByIdAndUpdate(userId,{image:imageUrl})
    }

      res.json({success:true,message:'Profile updated successfully'})


  } catch (error) {
    res.json({success:false,message:error.message})
  }
}

// book appointment
export const bookAppointment=async(req,res)=>{
  try {
    
    const{docId,slotDate,slotTime}=req.body
    const userId = req.userId;
    const docData=await Doctor.findById(docId).select('-password')

    console.log("Doctor availability:", docData.available);

    if(!docData.available){
      return res.json({ success: false, message: 'doctor not available'});
    }

    let slots_booked=docData.slots_booked;
    if(slots_booked[slotDate]){
      if(slots_booked[slotDate].includes(slotTime)){
       return res.json({ success: false, message: 'slot not available' });
      }else{
        slots_booked[slotDate].push(slotTime)
      }
    }else{
      slots_booked[slotDate]=[]
      slots_booked[slotDate].push(slotTime)
    }

    const userData=await User.findById(userId).select('-password')
    delete docData.slots_booked

    const appointmentData={
      userId,
      docId,
      userData,
      docData,
      amount:docData.fees,
      slotTime,
      slotDate,
      date:Date.now()
    }

    const newAppontment=new Appointment(appointmentData)
    await newAppontment.save()

    await Doctor.findByIdAndUpdate(docId,{slots_booked})
    res.json({ success: true, message: 'Appontment booking'});

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}

// get all-appontment for this user

export const listAppontments=async(req,res)=>{
  try {
    
    const userId=req.userId
    const appointments=await Appointment.find({userId})
    res.json({success:true,appointments})
  } catch (error) {
    res.json({success:false,message:error.message})
  }

}

// cancle appontment

export const cancleAppontment=async(req,res)=>{
  try {
    
    const userId=req.userId
    const {appontmentId}=req.body
    const appointmentData=await Appointment.findById(appontmentId)

    if(appointmentData.userId!==userId){
      return res.json({success:false,message:'unauthorized'})
    }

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

// payment with stripe






export const payment=async(req,res)=>{
  try {
    
    const {appontmentId}=req.body
    const appontmentData=await Appointment.findById(appontmentId)
    if(!appontmentData || appontmentData.cancelled){
      return res.json({success:false,message:'appontment cancelled or not found'})
    }

   
    const paymentIntent = await stripe.paymentIntents.create({
      amount: appontmentData.amount * 100,
      currency: "egp",
      metadata: {
        appointmentId: appontmentId
      }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret
    });
  } catch (error) {
     res.json({success:false,message:error.message})
  }
}

export const markPaid = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    await Appointment.findByIdAndUpdate(appointmentId, { payment: true });
    res.json({ success: true, message: 'Appointment marked as paid' });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};