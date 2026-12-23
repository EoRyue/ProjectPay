const { prisma } = require("../data/prisma");

async function visualizarCarteirasRepository() {
    return prisma.wallet.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true
                }
            },
            ledgerEntries: true
        },
        orderBy: {
            createdAt: "asc"
        }
    });
}

async function visualizarCarteiraPorIdRepository(id, tx = prisma) {
    return tx.wallet.findUnique({
        where: { id },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true
                }
            },
            ledgerEntries: {
                orderBy: {
                    createdAt: "desc"
                }
            }
        }
    });
}

async function criarCarteiraRepository({ userId, type }, tx = prisma) {
    return tx.wallet.create({
        data: {
            userId,
            type
        }
    });
}

async function buscarCarteiraPlataformaRepository(tx = prisma) {
    return tx.wallet.findFirst({
        where: {
            type: "PLATFORM"
        }
    });
}

async function buscarCarteiraVendedorRepository(sellerId, tx = prisma) {
    return tx.wallet.findUnique({
        where: {
            userId_type: {
                userId: sellerId,
                type: "SELLER"
            }
        }
    });
}

module.exports = {
    visualizarCarteirasRepository,
    visualizarCarteiraPorIdRepository,
    criarCarteiraRepository,
    buscarCarteiraPlataformaRepository,
    buscarCarteiraVendedorRepository
};
