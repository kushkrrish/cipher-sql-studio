const mongoose=require("mongoose");
const {MONGODB_URI}=require("./serverConfig");
const connectToMongoDB=async()=>{
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        
        throw new Error("Failed to connect to MongoDB: "+error.message);
    }
}
module.exports=connectToMongoDB