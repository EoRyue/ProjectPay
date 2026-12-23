const { prisma } = require("../data/prisma");

// Lista todos os produtos com dados básicos do vendedor
async function visualizarProdutosRepository() {
    return prisma.product.findMany({
        include: {
            seller: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        },
        orderBy: {
            createdAt: "asc"
        }
    });
}

// Busca um produto pelo ID (aceita tx opcional para rodar dentro de $transaction)
async function visualizarProdutoPorIdRepository(id, tx = prisma) {
    return tx.product.findUnique({
        where: { id },
        include: {
            seller: {
                select: {
                    id: true,
                    name: true,
                    email: true
                }
            }
        }
    });
}

// Update atômico condicional de estoque (anti-overselling - Regra 4 do AIPLANNING.md)
// Só decrementa se o estoque atual for maior ou igual (>= gte) à quantidade solicitada
async function baixaEstoqueProdutoRepository(productId, quantity, tx = prisma) {
    return tx.product.updateMany({
        where: {
            id: productId,
            stock: { gte: quantity }
        },
        data: {
            stock: { decrement: quantity }
        }
    });
}

module.exports = {
    visualizarProdutosRepository,
    visualizarProdutoPorIdRepository,
    baixaEstoqueProdutoRepository
};
