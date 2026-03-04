// index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Para permitir requisições do frontend
const app = express();
const port = process.env.PORT || 3001; // Porta para o backend

// --- Middlewares ---
app.use(cors()); // Habilita CORS para todas as origens (ajuste para produção)
app.use(express.json()); // Permite que o servidor entenda JSON

// --- Conexão com MongoDB ---
const mongoURI = 'mongodb://localhost:27017/culinaryHubDB'; // URL do seu MongoDB local
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB conectado com sucesso!'))
.catch(err => console.error('Erro ao conectar com MongoDB:', err));

// --- Rotas (Endpoints) ---
// Exemplo de rota de teste
app.get('/', (req, res) => {
  res.send('Servidor backend rodando!');
});

// Importe e use suas rotas aqui (ex: rotas de usuários, pratos, pedidos)
// const userRoutes = require('./routes/userRoutes');
// app.use('/api/users', userRoutes);


const pratoRoutes = require('./routes/pratoRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

app.use('/api/pratos', pratoRoutes);
app.use('/api/pedidos', pedidoRoutes);

// --- Inicia o Servidor ---
app.listen(port, () => {
  console.log(`Servidor backend rodando em http://localhost:${port}`);
});