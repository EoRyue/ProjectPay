const { prisma } = require("../data/prisma");

async function visualizarUsuariosRepository() {
    return prisma.user.findMany({
        orderBy: {
            createdAt: "asc"
        }
    });
};

async function visualizarUsuarioPorIdRepository(id, tx = prisma) {
    return tx.user.findUnique({
        where: { id: id }
    });
};

async function criarUsuarioRepository({name, email, role}, tx = prisma) {

    return tx.user.create({
        data: {
            name: name,
            email: email,
            role: role
        }
    });
};

async function atualizarUsuarioRepository(id, dadosAtualizacao) {

    return prisma.user.update({
        where: {
            id: id
        },

        data: {
            name: dadosAtualizacao.name,
            email: dadosAtualizacao.email,
            role: dadosAtualizacao.role
        }
    });
};

async function deletarUsuarioRepository(id) {

    return prisma.user.delete({
        where: {
            id: id
        }
    });
};

module.exports = {
    visualizarUsuariosRepository,
    visualizarUsuarioPorIdRepository,
    criarUsuarioRepository,
    atualizarUsuarioRepository,
    deletarUsuarioRepository
};
