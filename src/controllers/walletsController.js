const {
  visualizarCarteirasService,
  visualizarCarteiraPorIdService,
} = require("../services/walletsService");

async function visualizarCarteiras(req, res) {
  try {
    const carteiras = await visualizarCarteirasService();

    return res.status(200).json({ carteiras });
  } catch (error) {
    console.error(`[ERRO - walletsController]: Não foi possível visualizar as carteiras. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível visualizar as carteiras." });
  }
}

async function visualizarCarteiraPorId(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID da carteira inválido." });
    }

    const carteira = await visualizarCarteiraPorIdService(id);

    if (!carteira) {
      return res.status(404).json({ message: "Não foi possível encontrar a carteira." });
    }

    return res.status(200).json({ carteira });
  } catch (error) {
    console.error(`[ERRO - walletsController]: Não foi possível visualizar a carteira por ID. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível encontrar a carteira." });
  }
}

module.exports = {
  visualizarCarteiras,
  visualizarCarteiraPorId,
};
