const { Router } = require("express");
const {
  visualizarChavesIdempotencia,
  visualizarChaveIdempotencia,
} = require("../controllers/idempotencyKeysController");
const { validateUuidParam } = require("../middlewares/validateUuidParam");

const idempotencyKeysRoutes = Router();

// Chaves de idempotência são gravadas internamente em POST /orders: apenas consulta para auditoria do sandbox
idempotencyKeysRoutes.get("/", visualizarChavesIdempotencia);
idempotencyKeysRoutes.get("/:key", validateUuidParam("key"), visualizarChaveIdempotencia);

module.exports = idempotencyKeysRoutes;
