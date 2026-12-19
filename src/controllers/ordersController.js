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
        console.error(`[ERRO - ordersController]: Não foi possível visualizar os pedidos.
                        Erro: ${error.message}`);

        return res.status(500).json({ message: "Não foi possível visualizar os pedidos"});
    };
};

async function visualizarPedidoPorId(req, res) {
        try {
            const { id } = req.params;

            if (!id) {
                return res.status(400).json({ message: "ID do pedido inválido" });
            };

            const pedido = await visualizarPedidoPorIdService(id);

            if (!pedido) {
                return res.status(404).json({ message: "Não foi possível encontrar o pedido" });
            };

            return res.status(200).json({ pedido });

        } catch (error) {
            console.error(`[ERRO - ordersController] - Não foi possível encontrar o pedido
                            Erro: ${error.message}`);
            
            return res.status(500).json({ message: "Não foi possível encontrar o pedido" });
        };
};

const realizarPedido = async (req, res) => {
    try {
        const { buyerId, productId, quantity } = req.body;
        const idempotencyKey = req.headers["idempotency-key"];
        
        const novoPedido = await realizarPedidoService(buyerId, productId, quantity, idempotencyKey);

        if (!novoPedido) {
            return res.status(400).json({ message: "Não foi possível realizar o pedido" });
        };

        return res.status(201).json({ novoPedido });

    } catch (error) {
        console.error(`[ERRO - ordersController] - Não foi possível realizar o pedido.
                        Erro: ${error.message}`);

        return res.status(500).json({ message: "Não foi possível realizar o pedido" });
    };
};

const estornarPedido = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "ID do pedido inválido" });
        };
        
        const pedido = await estornarPedidoService(id);

        if (!pedido) {
            return res.status(404).json({ message: "Não foi possível estornar o pedido"});
        };

        return res.status(200).json({ pedido });

    } catch (error) {
        console.error(`[ERRO - ordersController]: Não foi possível estornar o pedido.
                        Erro: ${error.message}`);

        return res.status(500).json({ message: "Não foi possível estornar o pedido."});
    };
};

module.exports = {
    visualizarPedidos,
    visualizarPedidoPorId,
    realizarPedido,
    estornarPedido
};
