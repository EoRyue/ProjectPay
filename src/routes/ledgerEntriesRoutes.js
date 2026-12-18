const { Router } = require("express");
const {
  visualizarLancamentos,
  visualizarLancamentosPorCarteira,
} = require("../controllers/ledgerEntriesController");

const ledgerEntriesRoutes = Router();

// Ledger é imutável (append-only): apenas rotas de consulta/auditoria
// Visualizar todos os lançamentos do Livro-Razão
ledgerEntriesRoutes.get("/", visualizarLancamentos);
// Visualizar lançamentos de uma carteira específica
ledgerEntriesRoutes.get("/wallet/:walletId", visualizarLancamentosPorCarteira);

module.exports = ledgerEntriesRoutes;
