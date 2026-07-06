// 1. ISSO DEVE FICAR NA LINHA 1, ANTES DE QUALQUER OUTRO IMPORT
import dotenv from 'dotenv';
dotenv.config(); 

// 2. Só agora você importa os arquivos locais do seu projeto
import express from 'express';
import connectDB from './db/connectMongo.js'; // Ajustado para o seu novo caminho
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Inicializa o Banco de Dados
connectDB();

const app = express();
app.use(express.json());


// 4. Declaração dos Endpoints da API
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes); // <-- Rota mapeada com sucesso

// Rota base de teste
app.get('/', (req, res) => {
  res.send('API do DevLivery rodando com sucesso!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});