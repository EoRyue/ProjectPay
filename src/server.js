// Importando o .env do projeto
require('dotenv').config();

// Importando todos os arquivos de rotas do projeto
const idempotencyKeysRoutes = require("./routes/idempotencyKeysRoutes");
const ledgerEntriesRoutes = require("./routes/ledgerEntriesRoutes");
const ordersRoutes = require("./routes/ordersRoutes");
const productsRoutes = require("./routes/productsRoutes");
const userRoutes = require("./routes/usersRoutes");
const walletsRoutes = require("./routes/walletsRoutes");

// Importando os recursos do express
const express = require("express");

// Criando uma instância do express na variável "app"
const app = express();

// Importando os recursos de cors
const cors = require("cors");

// Configurações do cors
app.use(cors({
  origin: process.env.FRONTEND_URL || "*", // No momento aceita qualquer requisição, mas depois colocarei o link correto em FRONTEND_URL
  methods: ["GET", "POST", "PUT", "DELETE"], // Permitindo que os 4 métodos usados nas rotas sejam permitidos
  allowedHeaders: ["Content-Type", "Authorization", "Idempotency-Key"], // além dos headers padrões, também coloquei "idempotency-key" porque senão as rotas que usam isso são bloqueadas
}));

// Fazendo com que a API entenda JSON
app.use(express.json());

// Fazendo a variável "app" escutar todas os arquivos routes em suas respectivas rotas
app.use("/idempotency-keys", idempotencyKeysRoutes);
app.use("/ledger-entries", ledgerEntriesRoutes);
app.use("/orders", ordersRoutes);
app.use("/products", productsRoutes);
app.use("/users", userRoutes);
app.use("/wallets", walletsRoutes);

// Aplicando a porta que a API escuta a variável PORT
const PORT = process.env.PORT || 3000;

// Fazendo a API escutar na porta inserida no .env
app.listen(PORT, () => {
    console.log(`[SUCESSO - server.js]: API rodando com sucesso na porta ${PORT}!`);
});

