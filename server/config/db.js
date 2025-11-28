import mongoose from "mongoose"


export const dataBase=async(req,res)=>{
    try {
        if(mongoose.connect(process.env.MONGO_URL)){
            console.log('database connected successfully ...');
           
            
        }else{
            console.log('error in db');
            
        }
        
    } catch (error) {
        res.json(error.message)
        
    }
}