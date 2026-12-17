
const jwt = require("jsonwebtoken");

// Verifica se o usuário está autenticado
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            erro: "Token de autenticação não informado."
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            erro: "Token inválido ou expirado."
        });
    }
}

module.exports = authenticateToken;
