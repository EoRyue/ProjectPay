const { Router } = require("express");
const {
  visualizarProdutos,
  visualizarProdutoPorId,
} = require("../controllers/productsController");
const { validateUuidParam } = require("../middlewares/validateUuidParam");

const productsRoutes = Router();

// Produtos são fixos (populados via seed): apenas rotas de consulta
productsRoutes.get("/", visualizarProdutos);
productsRoutes.get("/:id", validateUuidParam("id"), visualizarProdutoPorId);

module.exports = productsRoutes;
