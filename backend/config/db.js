const mongoose =require("mongoose");
 const connectDB =async () => {
    try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGODB created");
    }
    catch(error){
        console.log("Erreur Message:",error.message);
        process.exit(1);
    }
}
module.exports=connectDB