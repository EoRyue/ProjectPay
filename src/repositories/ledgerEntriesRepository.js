const { prisma } = require("../data/prisma");

// Livro-Razão (Ledger) é imutável (append-only): apenas consultas e inserções (nunca UPDATE/DELETE)
async function visualizarLancamentosRepository() {
    return prisma.ledgerEntry.findMany({
        include: {
            wallet: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            role: true
                        }
                    }
                }
            },
            order: {
                select: {
                    id: true,
                    status: true,
                    amountCents: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}

async function visualizarLancamentosPorCarteiraRepository(walletId) {
    return prisma.ledgerEntry.findMany({
        where: { walletId },
        include: {
            order: {
                select: {
                    id: true,
                    status: true,
                    amountCents: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}

async function criarLancamentosRepository(lancamentos, tx = prisma) {
    return tx.ledgerEntry.createMany({
        data: lancamentos
    });
}

async function buscarLancamentosPorPedidoRepository(orderId, tx = prisma) {
    return tx.ledgerEntry.findMany({
        where: { orderId },
        orderBy: {
            createdAt: "asc"
        }
    });
}

module.exports = {
    visualizarLancamentosRepository,
    visualizarLancamentosPorCarteiraRepository,
    criarLancamentosRepository,
    buscarLancamentosPorPedidoRepository
};
