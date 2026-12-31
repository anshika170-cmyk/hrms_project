import express from 'express'; import cors from 'cors';
import authRoutes from './routes/auth.js'; import employeeRoutes from './routes/employees.js'; import departmentRoutes from './routes/departments.js'; import attendanceRoutes from './routes/attendance.js'; import leaveRoutes from './routes/leaves.js'; import payrollRoutes from './routes/payroll.js'; import dashboardRoutes from './routes/dashboard.js';
const app=express(); app.use(cors({origin:true})); app.use(express.json());
app.get('/',(_req,res)=>res.json({message:'HRMS API is running'}));
app.use('/api/auth',authRoutes);app.use('/api/employees',employeeRoutes);app.use('/api/departments',departmentRoutes);app.use('/api/attendance',attendanceRoutes);app.use('/api/leaves',leaveRoutes);app.use('/api/payroll',payrollRoutes);app.use('/api/dashboard',dashboardRoutes);
app.use((err,_req,res,_next)=>{console.error(err);if(err.code===11000)return res.status(409).json({message:'A record with this unique value already exists.'});if(err.name==='ValidationError')return res.status(400).json({message:err.message});res.status(500).json({message:'Something went wrong on the server.'});});
export default app;
