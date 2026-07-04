// 1. Carrega as variáveis de ambiente primeiro
import dotenv from 'dotenv';
dotenv.config();

// 2. Importações das dependências e configurações
import express from 'express';
import connectDB from './config/db.js';

// 3. Importações das Rotas 
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js'; // <-- IMPORTAÇÃO CORRIGIDA AQUI

// Inicializa o Banco de Dados
connectDB();

const app = express();

// Middleware para ler JSON no corpo das requisições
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