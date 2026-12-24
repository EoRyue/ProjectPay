const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validateUuidParam(paramId = "id") {
    return function verificarDados(req, res, next) {
        const valor = req.params[paramId];

        if (!valor || typeof valor !== "string" || !UUID_REGEX.test(valor.trim())) {
            console.error(`[ERRO - validateUuidParam]: O parâmetro '${paramId}' deve ser um UUID válido. Enviado: ${valor}`);

            return res.status(400).json({
                message: `O parâmetro '${paramId}' é obrigatório e deve ser um UUID válido.`
            });
        }

        req.params[paramId] = valor.trim();

        return next();
    };
}

module.exports = {
    validateUuidParam
};
