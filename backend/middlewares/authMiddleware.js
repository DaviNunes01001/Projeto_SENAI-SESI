const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  // Protege rotas que exigem um token JWT no cabecalho Authorization.
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      mensagem: "Token não enviado",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.usuario = decoded;

    next();
  } catch {
    return res.status(401).json({
      mensagem: "Token inválido",
    });
  }
}

module.exports = authMiddleware;