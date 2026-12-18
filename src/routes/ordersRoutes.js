const { Router } = require("express");
const {
  visualizarPedidos,
  visualizarPedidoPorId,
  realizarPedido,
  estornarPedido,
} = require("../controllers/ordersController");

const ordersRoutes = Router();

// Visualizar todos os pedidos
ordersRoutes.get("/", visualizarPedidos);
// Visualizar um pedido específico
ordersRoutes.get("/:id", visualizarPedidoPorId);
// Realizar nova compra (exige header Idempotency-Key)
ordersRoutes.post("/", realizarPedido);
// Estornar pedido (gera lançamentos DEBIT no Ledger)
ordersRoutes.post("/:id/refund", estornarPedido);

module.exports = ordersRoutes;
