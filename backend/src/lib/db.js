
import mongoose from "mongoose"





export const connectDB = async () =>{
    const URI = 'mongodb+srv://amank27092002:L7dyXjOu4hnLVvDK@cluster0.suipfyd.mongodb.net/streamify_db?retryWrites=true&w=majority&appName=Cluster0'

    try{
       const  conn = await mongoose.connect(URI);
       console.log(`MongoDB connected ${conn.connection.host}`);

    }
catch(error){
    console.log("error in mongodb",error)
    process.exit(1);

}
    

}