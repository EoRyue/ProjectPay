const {
    visualizarPedidosService,
    visualizarPedidoPorIdService,
    realizarPedidoService,
    estornarPedidoService
} = require("../services/ordersService");

async function visualizarPedidos(req, res) {
    try {
        const pedidos = await visualizarPedidosService();

        return res.status(200).json({ pedidos });
    } catch (error) {
        console.error(`[ERRO - ordersController]: Não foi possível visualizar os pedidos. Erro: ${error.message}`);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode ? error.message : "Não foi possível visualizar os pedidos."
        });
    };
};

async function visualizarPedidoPorId(req, res) {
    try {
        const { id } = req.params;

        const pedido = await visualizarPedidoPorIdService(id);

        return res.status(200).json({ pedido });

    } catch (error) {

        console.error(`[ERRO - ordersController]: Não foi possível encontrar o pedido. Erro: ${error.message}`);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode ? error.message : "Não foi possível encontrar o pedido."
        });
    };
};

const realizarPedido = async (req, res) => {
    try {
        const { buyerId, productId, quantity } = req.body;

        const idempotencyKey = req.headers["idempotency-key"];

        const resultado = await realizarPedidoService(buyerId, productId, quantity, idempotencyKey);

        return res.status(resultado.statusCode).json(resultado.body);

    } catch (error) {
        console.error(`[ERRO - ordersController]: Não foi possível realizar o pedido. Erro: ${error.message}`);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode ? error.message : "Não foi possível realizar o pedido."
        });
    };
};

const estornarPedido = async (req, res) => {
    try {
        const { id } = req.params;
        const pedido = await estornarPedidoService(id);

        return res.status(200).json({ pedido });
    } catch (error) {
        console.error(`[ERRO - ordersController]: Não foi possível estornar o pedido. Erro: ${error.message}`);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode ? error.message : "Não foi possível estornar o pedido."
        });
    };
};

module.exports = {
    visualizarPedidos,
    visualizarPedidoPorId,
    realizarPedido,
    estornarPedido
};
