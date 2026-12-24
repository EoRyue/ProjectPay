const { Router } = require("express");
const {
  visualizarUsuarios,
  visualizarUsuarioPorId,
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
} = require("../controllers/usersController");

const {
  validarCriacaoUsuario,
  validarAtualizacaoUsuario,
} = require("../middlewares/usersMiddleware");
const { validateUuidParam } = require("../middlewares/validateUuidParam");

const userRoutes = Router();

userRoutes.get("/", visualizarUsuarios);
userRoutes.get("/:id", validateUuidParam("id"), visualizarUsuarioPorId);
userRoutes.post("/", validarCriacaoUsuario, criarUsuario);
userRoutes.put("/:id", validateUuidParam("id"), validarAtualizacaoUsuario, atualizarUsuario);
userRoutes.delete("/:id", validateUuidParam("id"), deletarUsuario);

module.exports = userRoutes;
