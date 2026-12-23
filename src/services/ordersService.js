const {
    visualizarPedidosRepository,
    visualizarPedidoPorIdRepository,
    realizarPedidoRepository,
    estornarPedidoRepository
} = require("../repositories/ordersRepository");

const {
    visualizarProdutoPorIdRepository,
    baixaEstoqueProdutoRepository
} = require("../repositories/productsRepository");

const { visualizarUsuarioPorIdRepository } = require("../repositories/usersRepository");

const {
    buscarCarteiraPlataformaRepository,
    buscarCarteiraVendedorRepository
} = require("../repositories/walletsRepository");

const {
    criarLancamentosRepository,
    buscarLancamentosPorPedidoRepository
} = require("../repositories/ledgerEntriesRepository");

const {
    visualizarChaveIdempotenciaRepository,
    salvarIdempotencyKeyRepository
} = require("../repositories/idempotencyKeysRepository");

const { prisma } = require("../data/prisma");

async function visualizarPedidosService() {
    try {
        const pedidos = await visualizarPedidosRepository();

        if (pedidos.length === 0) {
            console.log("[ALERTA - ordersService]: A tabela de pedidos está vazia");
        };

        // Retorno a lista de pedidos, independente se ela vem vazia ou não.
        return pedidos;
    } catch (error) {
        console.error(`[ERRO - ordersService]: Não foi possível visualizar os pedidos. Erro: ${error.message}`);

        throw error;
    };
};

async function visualizarPedidoPorIdService(id) {
    try {
        const pedido = await visualizarPedidoPorIdRepository(id);

        if (!pedido) {
            console.error(`[ALERTA - ordersService]: O pedido de ID ${id} não existe`);

            const erro = new Error(`O pedido de ID ${id} não existe`);
            erro.statusCode = 404;

            throw erro;
        };

        return pedido;
    } catch (error) {
        console.error(`[ERRO - ordersService]: Não foi possível visualizar pedido pelo ID ${id}. Erro: ${error.message}`);

        throw error;
    };
};

async function realizarPedidoService(buyerId, productId, quantity, idempotencyKey) {
    try {
        // 1. Verifica na tabela de idempotência se a idempotencyKey já existe
        const chaveExistente = await visualizarChaveIdempotenciaRepository(idempotencyKey);

        if (chaveExistente) {
            return {
                statusCode: chaveExistente.statusCode,
                body: chaveExistente.responseBody
            };
        };

        // 2. Executa todo o fluxo financeiro de forma atômica
        const processoPedido = await prisma.$transaction(async (tx) => {
            // Verifica se o comprador existe
            const comprador = await visualizarUsuarioPorIdRepository(buyerId, tx);

            if (!comprador) {
                const erro = new Error(`O comprador de ID ${buyerId} não existe`);
                erro.statusCode = 404;
                throw erro;
            };

            // Busca o produto dentro da transação
            const produto = await visualizarProdutoPorIdRepository(productId, tx);

            if (!produto) {
                const erro = new Error(`O produto de ID ${productId} não existe`);
                erro.statusCode = 404;
                throw erro;
            };

            // Baixa atômica condicional no estoque (anti-overselling)
            const estoqueAtualizado = await baixaEstoqueProdutoRepository(productId, quantity, tx);

            if (estoqueAtualizado.count === 0) {
                const erro = new Error("Estoque insuficiente");
                erro.statusCode = 409;
                throw erro;
            };

            // Calcula o valor total e o split exato em centavos (sem perda de centavos)
            const precoPedidoCentavos = produto.priceCents * quantity;
            const partePlataforma = Math.floor(precoPedidoCentavos * 0.1);
            const parteVendedor = precoPedidoCentavos - partePlataforma;

            // Busca as carteiras da plataforma e do vendedor
            const carteiraPlataforma = await buscarCarteiraPlataformaRepository(tx);
            const carteiraVendedor = await buscarCarteiraVendedorRepository(produto.sellerId, tx);

            if (!carteiraPlataforma || !carteiraVendedor) {
                const erro = new Error("Carteira da plataforma ou do vendedor não encontrada");
                erro.statusCode = 500;
                throw erro;
            };

            // Cria o pedido
            const pedido = await realizarPedidoRepository(
                { buyerId, productId, quantity, amountCents: precoPedidoCentavos },
                tx
            );

            // Registra os 2 créditos do split no Livro-Razão (Ledger)
            const lancamentos = [
                {
                    orderId: pedido.id,
                    walletId: carteiraPlataforma.id,
                    amountCents: partePlataforma,
                    type: "CREDIT",
                    description: `Taxa da plataforma de 10% do pedido de ID ${pedido.id}`
                },
                {
                    orderId: pedido.id,
                    walletId: carteiraVendedor.id,
                    amountCents: parteVendedor,
                    type: "CREDIT",
                    description: `Repasse do vendedor de 90% do pedido de ID ${pedido.id}`
                }
            ];

            await criarLancamentosRepository(lancamentos, tx);

            // Monta e salva a resposta na tabela de idempotência dentro da mesma transação
            const responseBody = {
                pedido,
                split: {
                    partePlataforma,
                    parteVendedor
                }
            };

            await salvarIdempotencyKeyRepository(
                { key: idempotencyKey, statusCode: 201, responseBody },
                tx
            );

            return { statusCode: 201, body: responseBody };
        });

        return processoPedido;
    } catch (error) {
        // Race condition de clique duplo simultâneo na mesma Idempotency-Key
        if (error.code === "P2002") {
            const erro = new Error("Requisição duplicada em processamento");
            erro.statusCode = 409;
            throw erro;
        };

        console.error(`[ERRO - ordersService]: Não foi possível realizar o pedido. Erro: ${error.message}`);

        throw error;
    };
};

async function estornarPedidoService(id) {
    try {
        const pedidoEstornado = await prisma.$transaction(async (tx) => {
            const pedido = await visualizarPedidoPorIdRepository(id, tx);

            if (!pedido) {
                const erro = new Error(`O pedido de ID ${id} não existe`);
                erro.statusCode = 404;
                throw erro;
            };

            // Atualização atômica condicional: só estorna se ainda estiver PAID (evita double-refund)
            const atualizado = await estornarPedidoRepository(id, tx);

            if (atualizado.count === 0) {
                const erro = new Error("Este pedido já foi estornado");
                erro.statusCode = 409;
                throw erro;
            };

            // Busca os lançamentos CREDIT originais do pedido para gerar os DEBIT correspondentes (Ledger append-only)
            const lancamentosOriginais = await buscarLancamentosPorPedidoRepository(id, tx);

            const lancamentosEstorno = lancamentosOriginais
                .filter((lancamento) => lancamento.type === "CREDIT")
                .map((lancamento) => ({
                    orderId: pedido.id,
                    walletId: lancamento.walletId,
                    amountCents: lancamento.amountCents,
                    type: "DEBIT",
                    description: `Estorno - ${lancamento.description}`
                }));

            if (lancamentosEstorno.length > 0) {
                await criarLancamentosRepository(lancamentosEstorno, tx);
            };

            return { ...pedido, status: "REFUNDED" };
        });

        return pedidoEstornado;
    } catch (error) {
        console.error(`[ERRO - ordersService]: Não foi possível estornar o pedido. Erro: ${error.message}`);

        throw error;
    };
};

module.exports = {
    visualizarPedidosService,
    visualizarPedidoPorIdService,
    realizarPedidoService,
    estornarPedidoService
};
