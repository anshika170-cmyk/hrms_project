import { Router } from 'express'; import Payroll from '../models/Payroll.js'; import Employee from '../models/Employee.js'; import { protect, allowRoles } from '../middleware/auth.js';
const router=Router();router.use(protect);
router.get('/',async(req,res)=>{const filter={};if(req.user.role==='Employee'){const e=await Employee.findOne({user:req.user._id});filter.employee=e?._id||null;}res.json(await Payroll.find(filter).populate('employee','name employeeId').sort({month:-1}));});
router.post('/',allowRoles('Admin'),async(req,res)=>{const {employee,month,basic=0,allowances=0,deductions=0}=req.body;if(!employee||!month)return res.status(400).json({message:'Employee and month are required.'});const netPay=Number(basic)+Number(allowances)-Number(deductions);if(netPay<0)return res.status(400).json({message:'Deductions cannot exceed earnings.'});res.status(201).json(await Payroll.create({employee,month,basic,allowances,deductions,netPay}));});
export default router;
