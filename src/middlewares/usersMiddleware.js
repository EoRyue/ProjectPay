const ROLES_VALIDAS = ["BUYER", "SELLER", "PLATFORM"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Middleware sempre recebe (req, res, next):
// - Se algo estiver inválido -> responde direto com res.status(400).json(...) e para o fluxo
// - Se estiver tudo certo     -> chama next() para liberar a requisição até o controller
function validarCriacaoUsuario(req, res, next) {
    const { name, email, role } = req.body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
        return res.status(400).json({
            message: "Campo 'name' é obrigatório e deve ter ao menos 2 caracteres."
        });
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
        return res.status(400).json({
            message: "Campo 'email' é obrigatório e deve ser um e-mail válido."
        });
    }

    if (!role || typeof role !== "string" || !ROLES_VALIDAS.includes(role.toUpperCase())) {
        return res.status(400).json({
            message: "Campo 'role' é obrigatório. Valores aceitos: BUYER, SELLER ou PLATFORM."
        });
    }

    // Normaliza os dados no req.body antes de passar para o controller
    req.body.name = name.trim();
    req.body.email = email.trim().toLowerCase();
    req.body.role = role.toUpperCase();

    return next();
};

function validarAtualizacaoUsuario(req, res, next) {
    const { name, email, role } = req.body;

    if (name === undefined && email === undefined && role === undefined) {
        return res.status(400).json({
            message: "Informe ao menos um campo para atualizar: name, email ou role."
        });
    }

    if (name !== undefined) {
        if (typeof name !== "string" || name.trim().length < 2) {
            return res.status(400).json({
                message: "Campo 'name' deve ter ao menos 2 caracteres."
            });
        }
        req.body.name = name.trim();
    }

    if (email !== undefined) {
        if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
            return res.status(400).json({
                message: "Campo 'email' deve ser um e-mail válido."
            });
        }
        req.body.email = email.trim().toLowerCase();
    }

    if (role !== undefined) {
        if (typeof role !== "string" || !ROLES_VALIDAS.includes(role.toUpperCase())) {
            return res.status(400).json({
                message: "Campo 'role' inválido. Valores aceitos: BUYER, SELLER ou PLATFORM."
            });
        }
        req.body.role = role.toUpperCase();
    }

    return next();
}

module.exports = {
    validarCriacaoUsuario,
    validarAtualizacaoUsuario
};
