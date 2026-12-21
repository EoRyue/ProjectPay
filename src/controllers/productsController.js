const {
    visualizarProdutosService,
    visualizarProdutoPorIdService
} = require("../services/productsService");

async function visualizarProdutos(req, res) {
    try {
        const produtos = await visualizarProdutosService();

        return res.status(200).json({ produtos });
    } catch (error) {
        console.error(`[ERRO - productsController]: Não foi possível visualizar os produtos. Erro: ${error.message}`);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode ? error.message : "Não foi possível visualizar os produtos."
        });
    };
};

async function visualizarProdutoPorId(req, res) {
    try {
        const { id } = req.params;
        const produto = await visualizarProdutoPorIdService(id);

        return res.status(200).json({ produto });
    } catch (error) {
        console.error(`[ERRO - productsController]: Não foi possível visualizar o produto por ID. Erro: ${error.message}`);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode ? error.message : "Não foi possível visualizar o produto por ID."
        });
    };
};

module.exports = {
    visualizarProdutos,
    visualizarProdutoPorId
};
