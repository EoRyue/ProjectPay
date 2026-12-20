const { 
    visualizarLancamentosRepository,
    visualizarLancamentosPorCarteiraRepository
} = require("../repositories/ledgerEntriesRepository");

const { visualizarCarteiraPorIdRepository } = require("../repositories/walletsRepository");

async function visualizarLancamentosService() {
    try {
        const lancamentos = await visualizarLancamentosRepository();

        if (!lancamentos) {
            console.log("[!ALERTA - ledgerEntriesService]: Tabela de lançamentos vazia");

            return null
        };

        return lancamentos;

    } catch (error) {
        console.error("[ERRO - ledgerEntriesService]: Não foi possível visualizar a tabela de lançamentos");

        throw error;
    };
};

async function visualizarLancamentosPorCarteiraService(walletId) {
    try {
        // Chamando a função que verifica se o ID de carteira passado como argumento é válido
        const carteira = await visualizarCarteiraPorIdRepository(walletId);

        // Caso seja falso, criamos um erro com código 404 e retornamos ele.
        if (!carteira) {
            const erro = new Error(`A carteira de ID ${walletId} não existe`);

            erro.statusCode = 404;

            throw erro;
        };

        const lancamentosCarteira = await visualizarLancamentosPorCarteiraRepository(walletId);
        
        if (lancamentosCarteira.length === 0) {
            console.log(`[ALERTA - visualizarLancamentosPorCarteiraService]: A lista de lançamentos da carteira de ID ${walletId} está vazia`);

        };

        return lancamentosCarteira;

    } catch (error) {
        console.error(`[ERRO - ledgerEntriesService]: Não foi possível listar os lançamentos de carteira por ID.
                        Erro: ${error.message}`);
        throw error;
    };
};

module.exports = {
    visualizarLancamentosService,
    visualizarLancamentosPorCarteiraService
};