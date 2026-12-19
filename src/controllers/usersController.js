const {
  visualizarUsuariosService,
  visualizarUsuarioPorIdService,
  criarUsuarioService,
  atualizarUsuarioService,
  deletarUsuarioService,
} = require("../services/usersService");

async function visualizarUsuarios(req, res) {
  try {
    const usuarios = await visualizarUsuariosService();

    return res.status(200).json({ usuarios });
  } catch (error) {
    console.error(`[ERRO - usersController]: Não foi possível visualizar os usuários. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível visualizar os usuários." });
  }
}

async function visualizarUsuarioPorId(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID do usuário inválido." });
    }

    const usuario = await visualizarUsuarioPorIdService(id);

    if (!usuario) {
      return res.status(404).json({ message: "Não foi possível encontrar o usuário." });
    }

    return res.status(200).json({ usuario });
  } catch (error) {
    console.error(`[ERRO - usersController]: Não foi possível visualizar o usuário por ID. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({ message: "Não foi possível encontrar o usuário." });
  }
}

async function criarUsuario(req, res) {
  try {
    const { name, email, role } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({ message: "Campos obrigatórios: name, email e role." });
    }

    const usuario = await criarUsuarioService({ name, email, role });

    return res.status(201).json({ usuario });
  } catch (error) {
    console.error(`[ERRO - usersController]: Não foi possível criar o usuário. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Não foi possível criar o usuário.",
    });
  }
}

async function atualizarUsuario(req, res) {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;

    if (!id) {
      return res.status(400).json({ message: "ID do usuário inválido." });
    }

    const usuario = await atualizarUsuarioService(id, { name, email, role });

    if (!usuario) {
      return res.status(404).json({ message: "Não foi possível encontrar o usuário." });
    }

    return res.status(200).json({ usuario });
  } catch (error) {
    console.error(`[ERRO - usersController]: Não foi possível atualizar o usuário. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Não foi possível atualizar o usuário.",
    });
  }
}

async function deletarUsuario(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID do usuário inválido." });
    }

    const usuario = await deletarUsuarioService(id);

    if (!usuario) {
      return res.status(404).json({ message: "Não foi possível encontrar o usuário." });
    }

    return res.status(200).json({ message: "Usuário deletado com sucesso.", usuario });
  } catch (error) {
    console.error(`[ERRO - usersController]: Não foi possível deletar o usuário. Erro: ${error.message}`);

    return res.status(error.statusCode || 500).json({
      message: error.statusCode ? error.message : "Não foi possível deletar o usuário.",
    });
  }
}

module.exports = {
  visualizarUsuarios,
  visualizarUsuarioPorId,
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
};
