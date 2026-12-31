import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: { type: String, required: true, unique: true }, description: String, manager: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', default: null } }, { timestamps: true });
export default mongoose.model('Department', schema);
