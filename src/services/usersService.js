const {
    visualizarUsuariosRepository,
    visualizarUsuarioPorIdRepository,
    criarUsuarioRepository,
    atualizarUsuarioRepository,
    deletarUsuarioRepository
} = require("../repositories/usersRepository");

const { criarCarteiraRepository } = require("../repositories/walletsRepository");
const { prisma } = require("../data/prisma");

const ROLES_VALIDAS = ["BUYER", "SELLER", "PLATFORM"];

async function visualizarUsuariosService() {
    try {
        const usuarios = await visualizarUsuariosRepository();

        return usuarios;
    } catch (error) {
        console.error(`[ERRO - usersService]: Não foi possível listar os usuários. Erro: ${error.message}`);
        throw error;
    }
}

async function visualizarUsuarioPorIdService(id) {
    try {
        const usuario = await visualizarUsuarioPorIdRepository(id);

        if (!usuario) {
            const erro = new Error(`O usuário de ID ${id} não existe`);
            erro.statusCode = 404;
            throw erro;
        }

        return usuario;
    } catch (error) {
        console.error(`[ERRO - usersService]: Não foi possível buscar o usuário ${id}. Erro: ${error.message}`);
        throw error;
    }
}

async function criarUsuarioService({ name, email, role }) {
    try {
        if (!name || !email || !role) {
            const erro = new Error("Campos obrigatórios: name, email e role");
            erro.statusCode = 400;
            throw erro;
        }

        const roleNormalizada = String(role).toUpperCase();

        if (!ROLES_VALIDAS.includes(roleNormalizada)) {
            const erro = new Error(`Role '${role}' inválida. Use: BUYER, SELLER ou PLATFORM`);
            erro.statusCode = 400;
            throw erro;
        }

        const novoUsuario = await prisma.$transaction(async (tx) => {
            const usuarioCriado = await criarUsuarioRepository(
                { name, email, role: roleNormalizada },
                tx
            );

            // Vendedores e a conta da plataforma já nascem com sua carteira vinculada
            if (roleNormalizada === "SELLER" || roleNormalizada === "PLATFORM") {
                await criarCarteiraRepository(
                    { userId: usuarioCriado.id, type: roleNormalizada },
                    tx
                );
            }

            return usuarioCriado;
        });

        return novoUsuario;
    } catch (error) {
        if (error.code === "P2002") {
            const erro = new Error("Já existe um usuário cadastrado com este e-mail");
            erro.statusCode = 409;
            throw erro;
        }

        console.error(`[ERRO - usersService]: Não foi possível criar o usuário. Erro: ${error.message}`);
        throw error;
    }
}

async function atualizarUsuarioService(id, { name, email, role }) {
    try {
        const usuarioExistente = await visualizarUsuarioPorIdRepository(id);

        if (!usuarioExistente) {
            const erro = new Error(`O usuário de ID ${id} não existe`);
            erro.statusCode = 404;
            throw erro;
        }

        const dadosAtualizacao = {};

        if (name !== undefined) dadosAtualizacao.name = name;
        if (email !== undefined) dadosAtualizacao.email = email;

        if (role !== undefined) {
            const roleNormalizada = String(role).toUpperCase();

            if (!ROLES_VALIDAS.includes(roleNormalizada)) {
                const erro = new Error(`Role '${role}' inválida. Use: BUYER, SELLER ou PLATFORM`);
                erro.statusCode = 400;
                throw erro;
            }

            dadosAtualizacao.role = roleNormalizada;
        }

        if (Object.keys(dadosAtualizacao).length === 0) {
            const erro = new Error("Informe ao menos um campo para atualizar (name, email ou role)");
            erro.statusCode = 400;
            throw erro;
        }

        const usuarioAtualizado = await atualizarUsuarioRepository(id, dadosAtualizacao);

        return usuarioAtualizado;
        
    } catch (error) {
        if (error.code === "P2002") {
            const erro = new Error("Já existe um usuário cadastrado com este e-mail");
            erro.statusCode = 409;
            throw erro;
        }

        console.error(`[ERRO - usersService]: Não foi possível atualizar o usuário ${id}. Erro: ${error.message}`);
        throw error;
    }
}

async function deletarUsuarioService(id) {
    try {
        const usuarioExistente = await visualizarUsuarioPorIdRepository(id);

        if (!usuarioExistente) {
            const erro = new Error(`O usuário de ID ${id} não existe`);
            erro.statusCode = 404;
            throw erro;
        }

        const usuarioDeletado = await deletarUsuarioRepository(id);

        return usuarioDeletado;
    } catch (error) {
        if (error.code === "P2003") {
            const erro = new Error("Não é possível deletar um usuário que possui carteiras, produtos ou pedidos vinculados");
            erro.statusCode = 409;
            throw erro;
        }

        console.error(`[ERRO - usersService]: Não foi possível deletar o usuário ${id}. Erro: ${error.message}`);
        throw error;
    }
}

module.exports = {
    visualizarUsuariosService,
    visualizarUsuarioPorIdService,
    criarUsuarioService,
    atualizarUsuarioService,
    deletarUsuarioService
};
