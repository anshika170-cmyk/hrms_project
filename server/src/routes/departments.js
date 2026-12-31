import { Router } from 'express'; import Department from '../models/Department.js'; import { protect, allowRoles } from '../middleware/auth.js';
const router = Router(); router.use(protect);
router.get('/', async (_req,res)=>res.json(await Department.find().populate('manager','name employeeId')));
router.post('/',allowRoles('Admin'),async(req,res)=>{ if(!req.body.name) return res.status(400).json({message:'Department name is required.'}); res.status(201).json(await Department.create(req.body)); });
router.put('/:id',allowRoles('Admin'),async(req,res)=>{ const d=await Department.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}); if(!d)return res.status(404).json({message:'Department not found.'}); res.json(d); });
router.delete('/:id',allowRoles('Admin'),async(req,res)=>{ const d=await Department.findByIdAndDelete(req.params.id); if(!d)return res.status(404).json({message:'Department not found.'}); res.json({message:'Department deleted.'}); });
export default router;
