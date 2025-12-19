module.exports = function (req, res, next) {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(401).json({
            sucesso: false,
            mensagem: 'Token não informado'
        });
    }

    if (token !== process.env.API_TOKEN) {
        return res.status(403).json({
            sucesso: false,
            mensagem: 'Token inválido'
        });
    }

    next();
};
