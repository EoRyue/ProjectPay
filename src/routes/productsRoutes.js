const { Router } = require("express");
const {
  visualizarProdutos,
  visualizarProdutoPorId,
} = require("../controllers/productsController");

const productsRoutes = Router();

// Produtos são fixos (populados via seed): apenas rotas de consulta
// Visualizar todos os produtos
productsRoutes.get("/", visualizarProdutos);
// Visualizar um produto específico
productsRoutes.get("/:id", visualizarProdutoPorId);

module.exports = productsRoutes;
