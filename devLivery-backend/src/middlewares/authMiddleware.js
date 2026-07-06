import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET não está definido no arquivo .env');
  return secret;
};

// Verifica se o usuário está autenticado via Bearer token
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: 'Não autorizado - token ausente' });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const user = await User.findById(decoded.sub).select('_id name email');
    if (!user) {
      return res.status(401).json({ message: 'Não autorizado - usuário não encontrado' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Não autorizado - token inválido', error: err?.message });
  }
};

// Exige admin: neste projeto, assumimos que o campo é `role` no User.
// Se não existir, ele vai negar por segurança.
export const admin = (req, res, next) => {
  try {
    // Tenta ler role do usuário carregado
    const role = req.user?.role;
    if (role === 'admin') return next();

    return res.status(403).json({ message: 'Acesso negado: requer perfil admin' });
  } catch (err) {
    return res.status(403).json({ message: 'Acesso negado', error: err?.message });
  }
};

