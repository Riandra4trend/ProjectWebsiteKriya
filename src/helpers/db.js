import mongoose from "mongoose";

const { MONGODB_URI } = process.env;

if (!MONGODB_URI) {
    throw new Error("Please define the DB environment variable inside .env");
}

const connectMongoDB = async () => {
    try {
        const { connection } = await mongoose.connect(MONGODB_URI, {
            dbName: "kriya",
        })
        if(connection.readyState === 1) {
            return Promise.resolve(true);
        }
    } catch (err) {
        return Promise.reject(err);
    }
}

export default connectMongoDB;