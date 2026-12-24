const { Router } = require("express");
const {
  visualizarPedidos,
  visualizarPedidoPorId,
  realizarPedido,
  estornarPedido,
} = require("../controllers/ordersController");
const { validarDadosPedido } = require("../middlewares/ordersMiddleware");
const { validateUuidParam } = require("../middlewares/validateUuidParam");

const ordersRoutes = Router();

ordersRoutes.get("/", visualizarPedidos);
ordersRoutes.get("/:id", validateUuidParam("id"), visualizarPedidoPorId);
ordersRoutes.post("/", validarDadosPedido, realizarPedido);
ordersRoutes.post("/:id/refund", validateUuidParam("id"), estornarPedido);

module.exports = ordersRoutes;
