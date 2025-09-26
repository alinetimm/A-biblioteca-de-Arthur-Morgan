// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protege a rota, verificando o token
exports.protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Anexa o usuário (sem a senha) e o papel ao objeto 'req'
            req.user = await User.findById(decoded.id).select('-password');
            req.user.role = decoded.role;

            next();
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Não autorizado, token falhou' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Não autorizado, sem token' });
    }
};

// Middleware para verificar o papel (role)
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: `O papel '${req.user.role}' não tem permissão para acessar este recurso` });
        }
        next();
    };
};