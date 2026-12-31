import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Employee from '../models/Employee.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role, employee: user.employee });
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Incorrect email or password.' });
  if (!user.active) return res.status(403).json({ message: 'Account is inactive.' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: publicUser(user) });
});
router.post('/register', protect, allowRoles('Admin'), async (req, res) => {
  const { name, email, password, role = 'Employee' } = req.body;
  if (!name || !email || !password || password.length < 6) return res.status(400).json({ message: 'Name, email and password (minimum 6 characters) are required.' });
  if (!['Admin', 'Manager', 'Employee'].includes(role)) return res.status(400).json({ message: 'Invalid role.' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'Email already registered.' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10), role });
  res.status(201).json({ user: publicUser(user) });
});
router.get('/me', protect, async (req, res) => res.json({ user: publicUser(req.user) }));
export default router;
