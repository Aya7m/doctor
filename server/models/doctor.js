import mongoose from  "mongoose";

const doctorSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    image:{type:String,required:true},
    speciality:{type:String,required:true},
    degree:{type:String,required:true},
    experience:{type:String,required:true},
    about:{type:String,required:true},
    fees:{type:Number,required:true},
    address:{type:Object,required:true},
    available:{type:Boolean,default:true},
    date:{type:Number,required:true},
    slots_booked:{type:Object,default:{}}

},{minimize:false})

// minimize=false مش بيخلي الاسلوت بوكت فاضي لازم يتملي

export const Doctor=mongoose.model('Doctor',doctorSchema)