import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  employeeId: { type: String, unique: true, required: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: String, designation: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', default: null },
  joiningDate: { type: Date, default: Date.now },
  salary: { type: Number, min: 0, default: 0 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
}, { timestamps: true });
export default mongoose.model('Employee', schema);
