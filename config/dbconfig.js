import mongoose from "mongoose"

const dbconnect=async()=>{ 
   try {
    await mongoose.connect(process.env.DB_URI)
    console.log("DB connected successfully")
   }catch(err){
       console.log("DB connection failed",err)
   }
}
export default dbconnect