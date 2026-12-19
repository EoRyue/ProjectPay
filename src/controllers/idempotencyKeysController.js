const {
  visualizarChavesIdempotenciaService,
  visualizarChaveIdempotenciaService,
} = require("../services/idempotencyKeysService");

async function visualizarChavesIdempotencia(req, res) {
  try {
    const chaves = await visualizarChavesIdempotenciaService();

    return res.status(200).json({ chaves });
  } catch (error) {
    console.error(`[ERRO - idempotencyKeysController]: Não foi possível visualizar as chaves de idempotência. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível visualizar as chaves de idempotência." });
  }
}

async function visualizarChaveIdempotencia(req, res) {
  try {
    const { key } = req.params;

    if (!key) {
      return res.status(400).json({ message: "Chave de idempotência inválida." });
    }

    const chave = await visualizarChaveIdempotenciaService(key);

    if (!chave) {
      return res.status(404).json({ message: "Chave de idempotência não encontrada." });
    }

    return res.status(200).json({ chave });
  } catch (error) {
    console.error(`[ERRO - idempotencyKeysController]: Não foi possível consultar a chave de idempotência. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível consultar a chave de idempotência." });
  }
}

module.exports = {
  visualizarChavesIdempotencia,
  visualizarChaveIdempotencia,
};
