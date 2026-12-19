const { visualizarProdutosService, visualizarProdutoPorIdService } = require("../services/productsService");

async function visualizarProdutos (req, res) {
    try {
        const produtos = await visualizarProdutosService();

        return res.status(200).json({ produtos });
    } catch (error) {
        console.error(`[ERRO - productsController]: Não foi possível visualizar os produtos.
                       Erro: ${error.message}`);
        
        return res.status(500).json({ message: "Não foi possível visualizar os produtos. "});
    };

};

async function visualizarProdutoPorId (req, res) {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "ID do Produto inválido" });
        };

        const produto = await visualizarProdutoPorIdService(id);

        if (!produto) {
            return res.status(404).json({ message: "Não foi possível encontrar o produto" });
        };

        return res.status(200).json({ produto });
    } catch (error) {
        console.error(`[ERRO - productsController]: Não foi possível visualizar o produto por ID
                       Erro: ${error.message}`);

        return res.status(500).json({ message: "Não foi possível visualizar o produto por ID"});
    };
    
};

module.exports = {
    visualizarProdutos,
    visualizarProdutoPorId
};
