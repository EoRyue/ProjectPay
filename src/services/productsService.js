const { visualizarProdutosRepository, visualizarProdutoPorIdRepository } = require("../repositories/productsRepository");

// Aqui apenas listamos os produtos e os retornamos nessa função, toda a questão de retornar códigos de erro fica com o controller
async function visualizarProdutosService() {
    try {
        const produtos = await visualizarProdutosRepository();

        return produtos;

    } catch (error) {
        console.error(`[ERRO - productsService]: Não foi possível visualizar os produtos.
                        Erro: ${error.message}`);
        
        throw error;
    };
};

async function visualizarProdutoPorIdService(id) {
    try {
        const produto = await visualizarProdutoPorIdRepository(id);

        if (!produto) {
            console.error(`[ERRO - productsService] - Não existe produto com o ID passado: ${id}`);

            const erro = new Error(`Não existe produto com o ID passado: ${id}`);
            
            erro.statusCode = 404;

            throw erro;
        };

        return produto;

    } catch (error) {
        console.error(`[ERRO - productsService] Não foi possível visualizar o produto pelo ID.
                        Erro: ${error.message}`);

        throw error;
    };
};

module.exports = {
    visualizarProdutosService,
    visualizarProdutoPorIdService
};