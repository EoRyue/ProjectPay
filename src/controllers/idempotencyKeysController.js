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

    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Não foi possível visualizar as chaves de idempotência.",
    });
  }
}

async function visualizarChaveIdempotencia(req, res) {
  try {
    const { key } = req.params;
    const chave = await visualizarChaveIdempotenciaService(key);

    return res.status(200).json({ chave });
  } catch (error) {
    console.error(`[ERRO - idempotencyKeysController]: Não foi possível consultar a chave de idempotência. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Não foi possível consultar a chave de idempotência.",
    });
  }
}

module.exports = {
  visualizarChavesIdempotencia,
  visualizarChaveIdempotencia,
};
