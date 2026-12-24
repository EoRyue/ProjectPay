const { Router } = require("express");
const {
  visualizarLancamentos,
  visualizarLancamentosPorCarteira,
} = require("../controllers/ledgerEntriesController");
const { validateUuidParam } = require("../middlewares/validateUuidParam");

const ledgerEntriesRoutes = Router();

// Ledger é imutável (append-only): apenas rotas de consulta/auditoria
ledgerEntriesRoutes.get("/", visualizarLancamentos);
ledgerEntriesRoutes.get("/wallet/:walletId", validateUuidParam("walletId"), visualizarLancamentosPorCarteira);

module.exports = ledgerEntriesRoutes;
