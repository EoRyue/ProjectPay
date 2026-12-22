const {
    visualizarChavesIdempotenciaRepository,
    visualizarChaveIdempotenciaRepository
} = require("../repositories/idempotencyKeysRepository");

async function visualizarChavesIdempotenciaService() {
    try {
        const chaves = await visualizarChavesIdempotenciaRepository();

        return chaves;
    } catch (error) {
        console.error(`[ERRO - idempotencyKeysService]: Não foi possível visualizar as chaves de idempotência. Erro: ${error.message}`);
        throw error;
    }
}

async function visualizarChaveIdempotenciaService(key) {
    try {
        const chave = await visualizarChaveIdempotenciaRepository(key);

        if (!chave) {
            const erro = new Error(`Chave de idempotência '${key}' não encontrada`);
            erro.statusCode = 404;
            throw erro;
        }

        return chave;
    } catch (error) {
        console.error(`[ERRO - idempotencyKeysService]: Não foi possível consultar a chave '${key}'. Erro: ${error.message}`);
        throw error;
    }
}

module.exports = {
    visualizarChavesIdempotenciaService,
    visualizarChaveIdempotenciaService
};
