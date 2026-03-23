import mongoose from "mongoose";
import colors from "colors";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    console.log("process.env.MONGO_URI: ", process.env.MONGO_URI);
    const conn = await mongoose.connect(process.env.MONGO_URI );
    console.log(`MongoDB Connected: ${conn.connection.host}`.bgMagenta.white);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`.bgRed.white);
    process.exit(1);
  }
};

export default connectDB;