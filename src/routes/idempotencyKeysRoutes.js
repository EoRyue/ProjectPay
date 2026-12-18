const { Router } = require("express");
const {
  visualizarChavesIdempotencia,
  visualizarChaveIdempotencia,
} = require("../controllers/idempotencyKeysController");

const idempotencyKeysRoutes = Router();

// Chaves de idempotência são gravadas internamente em POST /orders: apenas consulta para auditoria do sandbox
// Visualizar todas as chaves registradas
idempotencyKeysRoutes.get("/", visualizarChavesIdempotencia);
// Consultar uma chave específica
idempotencyKeysRoutes.get("/:key", visualizarChaveIdempotencia);

module.exports = idempotencyKeysRoutes;
