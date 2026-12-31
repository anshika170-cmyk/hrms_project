import { Router } from 'express';
import Employee from '../models/Employee.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router(); router.use(protect);
router.get('/', async (req, res) => {
  const filter = {};
  if (req.user.role === 'Employee') filter.user = req.user._id;
  if (req.query.search) filter.$and = [{ $or: [{ name: new RegExp(req.query.search, 'i') }, { email: new RegExp(req.query.search, 'i') }, { employeeId: new RegExp(req.query.search, 'i') }] }];
  const employees = await Employee.find(filter).populate('department', 'name').sort({ createdAt: -1 }); res.json(employees);
});
router.post('/', allowRoles('Admin'), async (req, res) => {
  const { employeeId, name, email } = req.body;
  if (!employeeId || !name || !email) return res.status(400).json({ message: 'Employee ID, name and email are required.' });
  const employee = await Employee.create(req.body); res.status(201).json(employee);
});
router.put('/:id', allowRoles('Admin'), async (req, res) => { const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('department', 'name'); if (!employee) return res.status(404).json({ message: 'Employee not found.' }); res.json(employee); });
router.delete('/:id', allowRoles('Admin'), async (req, res) => { const employee = await Employee.findByIdAndDelete(req.params.id); if (!employee) return res.status(404).json({ message: 'Employee not found.' }); res.json({ message: 'Employee deleted.' }); });
export default router;
