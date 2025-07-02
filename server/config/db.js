import mongoose from "mongoose";

const connectDB = async() => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);

        mongoose.connection.on('connected', () => {
            console.log("Database connected");
        });
    }
    catch(Err){
        console.log("Error in connecting to DB", Err.message);
    }
}

export default connectDB;