import mongoose from 'mongoose';

const connectMongoDB = async () => {
  const mongoUri = process.env.MONGODB_URI;





  if (!mongoUri) {
    throw new Error('MONGODB_URI não está definido no arquivo .env');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB conectado com sucesso');
  } catch (err) {
    const msg = err?.message || String(err);
    console.error('❌ Erro ao conectar ao MongoDB:', msg);
    console.error('📌 Dica: para Atlas, a URI geralmente precisa de `?retryWrites=true&w=majority` e (principalmente) `authSource=admin`.');

    process.exit(1);
  }
};

export default connectMongoDB;

