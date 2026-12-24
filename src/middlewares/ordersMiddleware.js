const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function validarDadosPedido(req, res, next) {

    // pegando a chave dos parâmetros da requisição
    const idempotencyKey = req.headers["idempotency-key"];

    // Verificações de integridade
    if (!idempotencyKey || typeof idempotencyKey !== "string" || !UUID_REGEX.test(idempotencyKey.trim())) {
        console.error(`[ERRO - ordersMiddleware]: A idempotencyKey '${idempotencyKey}' é obrigatória e deve ser válida`);

        return res.status(400).json({ message: `A idempotencyKey '${idempotencyKey}' é obrigatória e deve ser válida`} );

    };

    
    // Pegando os valores que verificaremos
    const { buyerId, productId, quantity } = req.body;

    // Verificações de integridade
    if (!buyerId || typeof buyerId !== "string" || !UUID_REGEX.test(buyerId.trim())) {
        console.error(`[ERRO - ordersMiddleware]: O 'buyerId' é obrigatório, deve ter formato válido e ser do tipo string`);

        return res.status(400).json({ message: "O 'buyerId' é obrigatório, deve ter formato válido e ser do tipo string"});
    };

    if (!productId || typeof productId !== "string" || !UUID_REGEX.test(productId.trim())) {
        console.error(`[ERRO - ordersMiddleware]: O 'productId' é obrigatório, deve ter formato válido e ser do tipo string`);

        return res.status(400).json({ message: "O 'productId' é obrigatório, deve ter formato válido e ser do tipo string"});
    };

    if (!quantity || !Number.isInteger(quantity) || quantity <= 0) {
        console.error(`[ERRO - ordersMiddleware]: O 'quantity' é obrigatório, ser do tipo integer e maior que 0`);

        return res.status(400).json({ message: "O 'quantity' é obrigatório, ser do tipo integer e maior que 0"});
    };

    // Salvando os dados já tratados no corpo da requisição para serem usados depois, só não coloquei em "quantity" porque
    // é um valor inteiro e ".trim()" só existe para strings.
    req.body.buyerId = buyerId.trim();
    req.body.productId = productId.trim();

    // Dando next pra requisição passar pro controller
    return next();
};

module.exports = {
    validarDadosPedido
};
