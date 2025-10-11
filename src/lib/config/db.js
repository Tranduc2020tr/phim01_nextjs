import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        if (mongoose.connections[0].readyState) {
            console.log("MongoDB đã được kết nối");
            return;
        }
        
        await mongoose.connect("mongodb+srv://tranduc2020tr_db_user:FSjYVppRAvNQ6xjY@cluster0.o329d2f.mongodb.net/dev?retryWrites=true&w=majority&appName=Cluster0");
        
        console.log("Kết nối MongoDB thành công");
    } catch (error) {
        console.log("Lỗi kết nối MongoDB:", error);
        throw error;
    }
}  