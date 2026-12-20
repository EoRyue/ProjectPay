const {
  visualizarLancamentosService,
  visualizarLancamentosPorCarteiraService,
} = require("../services/ledgerEntriesService");

async function visualizarLancamentos(req, res) {
  try {
    const lancamentos = await visualizarLancamentosService();

    return res.status(200).json({ lancamentos });
  } catch (error) {
    console.error(`[ERRO - ledgerEntriesController]: Não foi possível visualizar os lançamentos. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível visualizar os lançamentos." });
  };

};

async function visualizarLancamentosPorCarteira(req, res) {
  try {
    const { walletId } = req.params;

    if (!walletId) {
      return res.status(400).json({ message: "ID da carteira inválido." });
    };

    const lancamentos = await visualizarLancamentosPorCarteiraService(walletId);

    return res.status(200).json({ lancamentos });
  } catch (error) {
    console.error(`[ERRO - ledgerEntriesController]: Não foi possível visualizar os lançamentos da carteira. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Não foi possível visualizar os lançamentos da carteira.",
    });

  };

};

module.exports = {
  visualizarLancamentos,
  visualizarLancamentosPorCarteira,
};
