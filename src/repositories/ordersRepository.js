const { prisma } = require("../data/prisma");

async function visualizarPedidosRepository() {
    return prisma.order.findMany({
        include: {
            buyer: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            product: {
                select: {
                    id: true,
                    name: true,
                    priceCents: true
                }
            },
            ledgerEntries: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });
}

async function visualizarPedidoPorIdRepository(id, tx = prisma) {
    return tx.order.findUnique({
        where: { id },
        include: {
            buyer: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            },
            product: {
                select: {
                    id: true,
                    name: true,
                    priceCents: true
                }
            },
            ledgerEntries: true
        }
    });
}

async function realizarPedidoRepository({ buyerId, productId, quantity, amountCents }, tx = prisma) {
    return tx.order.create({
        data: {
            buyerId,
            productId,
            quantity,
            amountCents
        }
    });
}

// Update atômico condicional: só estorna se o pedido ainda estiver PAID (evita double-refund)
async function estornarPedidoRepository(id, tx = prisma) {
    return tx.order.updateMany({
        where: {
            id,
            status: "PAID"
        },
        data: {
            status: "REFUNDED"
        }
    });
}

module.exports = {
    visualizarPedidosRepository,
    visualizarPedidoPorIdRepository,
    realizarPedidoRepository,
    estornarPedidoRepository
};
