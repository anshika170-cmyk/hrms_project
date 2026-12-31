import jwt from 'jsonwebtoken';
import User from '../models/User.js';
// Read the token, verify it, then attach the user to the request.
export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Please log in first.' });
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user || !req.user.active) return res.status(401).json({ message: 'Account not found or inactive.' });
    next();
  } catch { res.status(401).json({ message: 'Invalid or expired token.' }); }
}
export const allowRoles = (...roles) => (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'You do not have permission for this action.' });
