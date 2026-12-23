const { prisma } = require("../data/prisma");

async function visualizarChavesIdempotenciaRepository() {
    return prisma.idempotencyKey.findMany({
        orderBy: {
            createdAt: "desc"
        }
    });
}

async function visualizarChaveIdempotenciaRepository(key, tx = prisma) {
    return tx.idempotencyKey.findUnique({
        where: { key }
    });
}

async function salvarIdempotencyKeyRepository({ key, statusCode, responseBody }, tx = prisma) {
    return tx.idempotencyKey.create({
        data: {
            key,
            statusCode,
            responseBody
        }
    });
}

module.exports = {
    visualizarChavesIdempotenciaRepository,
    visualizarChaveIdempotenciaRepository,
    salvarIdempotencyKeyRepository
};
