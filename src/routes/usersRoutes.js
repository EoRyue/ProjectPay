const { Router } = require("express");
const { 
        visualizarUsuarios,
        visualizarUsuarioPorId,
        criarUsuario,
        atualizarUsuario,
        deletarUsuario
      } = require("../controllers/usersController");
      
const userRoutes = new Router();

// Visualizar todos os usuários
userRoutes.get("/", visualizarUsuarios);
// Visualizar usuário específico
userRoutes.get("/:id", visualizarUsuarioPorId);
// Criar novo usuário'
userRoutes.post("/", criarUsuario);
// Atualizar Usuário
userRoutes.put("/:id", atualizarUsuario);
// Deletar Usuário
userRoutes.delete("/:id", deletarUsuario);

module.exports = userRoutes;