const {
    visualizarCarteirasRepository,
    visualizarCarteiraPorIdRepository
} = require("../repositories/walletsRepository");

// O saldo real da carteira é sempre auditável pela soma das entradas no Livro-Razão (Ledger)
function calcularSaldoCentavos(ledgerEntries = []) {
    return ledgerEntries.reduce((total, entry) => {
        if (entry.type === "CREDIT") {
            return total + entry.amountCents;
        }

        if (entry.type === "DEBIT") {
            return total - entry.amountCents;
        }

        return total;
    }, 0);
}

async function visualizarCarteirasService() {
    try {
        const carteiras = await visualizarCarteirasRepository();

        return carteiras.map((carteira) => {
            const { ledgerEntries, ...dadosCarteira } = carteira;

            return {
                ...dadosCarteira,
                balanceCents: calcularSaldoCentavos(ledgerEntries)
            };
        });
    } catch (error) {
        console.error(`[ERRO - walletsService]: Não foi possível visualizar as carteiras. Erro: ${error.message}`);
        throw error;
    }
}

async function visualizarCarteiraPorIdService(id) {
    try {
        const carteira = await visualizarCarteiraPorIdRepository(id);

        if (!carteira) {
            const erro = new Error(`A carteira de ID ${id} não existe`);
            erro.statusCode = 404;
            throw erro;
        }

        const { ledgerEntries, ...dadosCarteira } = carteira;

        return {
            ...dadosCarteira,
            balanceCents: calcularSaldoCentavos(ledgerEntries),
            ledgerEntries
        };
    } catch (error) {
        console.error(`[ERRO - walletsService]: Não foi possível visualizar a carteira ${id}. Erro: ${error.message}`);
        throw error;
    }
}

module.exports = {
    visualizarCarteirasService,
    visualizarCarteiraPorIdService
};
