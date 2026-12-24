const { Router } = require("express");
const {
  visualizarCarteiras,
  visualizarCarteiraPorId,
} = require("../controllers/walletsController");
const { validateUuidParam } = require("../middlewares/validateUuidParam");

const walletsRoutes = Router();

// Visualizar todas as carteiras (com saldo calculado via Ledger)
walletsRoutes.get("/", visualizarCarteiras);
// Visualizar uma carteira específica por ID
walletsRoutes.get("/:id", validateUuidParam("id"), visualizarCarteiraPorId);

module.exports = walletsRoutes;
