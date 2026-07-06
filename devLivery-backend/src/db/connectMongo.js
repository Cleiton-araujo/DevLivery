import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const connectDB = async () => {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI/MONGO_URI não está definido no arquivo .env');
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Erro de conexão: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;