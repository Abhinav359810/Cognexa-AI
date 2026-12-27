import mongoose from 'mongoose';

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: 'cognexa-ai' });
    console.log('Database connected');
}

export default connectDB;
