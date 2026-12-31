import {useEffect,useState} from 'react';
import api from '../api';
import PageTitle from '../components/PageTitle';
import {useAuth} from '../context/AuthContext';
export default function Payroll(){
    const {user}=useAuth();
    const admin=user.role==='Admin';
    const [rows,setRows]=useState([]);
    const [employees,setEmployees]=useState([]);
    const [form,setForm]=useState({
        employee:'',month:new Date().toISOString().slice(0,7),basic:0,allowances:0,deductions:0});
        const [error,setError]=useState('');
        async function load(){
            try{const [p,e]=await Promise.all([api.get('/payroll'),
                api.get('/employees')]);
                setRows(p.data);
                setEmployees(e.data)
            }catch(e){
                setError(e.response?.data?.message||'Could not load payroll.')}}useEffect(()=>{load()},[]);
                async function add(e){
                    e.preventDefault();
                    try{
                        await api.post('/payroll',form);
                        setError('');
                        load()}
                    catch(e){
                        setError(e.response?.data?.message||'Could not create payroll entry.')}}
                        return <>
                        <PageTitle title="Payroll" subtitle="Review salary records and monthly net pay."/>
                        {error&&<div className="alert alert-warning">{error}</div>
                        }{admin&&<form className="content-card mb-4" onSubmit={add}>
                            <h5>Create salary record</h5>
                            <div className="form-grid">
                                <div><label className="form-label">Employee</label>
                                <select className="form-select" required value={form.employee} onChange={e=>setForm({...form,employee:e.target.value})}>
                                    <option value="">Choose employee</option>
                                    {
                                    employees.map(e=>
                                    <option key={e._id} value={e._id}>{e.name} ({e.employeeId})
                                    </option>
                                    )}</select>
                                    </div>{
                                    [['month','Pay month','month'],['basic','Basic salary','number'],['allowances','Allowances','number'],['deductions','Deductions','number']].map(([key,label,type])=><div key={key}>
                                        <label className="form-label">
                                            {label}
                                            </label>
                                            <input className="form-control" type={type} required value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/>
                                            </div>
                                            )}
                                            </div>
                                            <p className="muted small mt-2">Net pay = Basic salary + Allowances − Deductions.</p>
                                            <button className="btn btn-primary">Save payroll</button>
                                            </form>
                                            }<div className="content-card">
                                                <div className="card-heading">
                                                    <div><h5>Payroll history</h5><p>Monthly salary entries</p></div>
                                                    </div>
                                                    <div className="table-responsive">
                                                        <table className="table align-middle">
                                                            <thead>
                                                                <tr>
                                                                    <th>EMPLOYEE</th>
                                                                    <th>MONTH</th>
                                                                    <th>BASIC</th>
                                                                    <th>ALLOWANCES</th>
                                                                    <th>DEDUCTIONS</th>
                                                                    <th>NET PAY</th></tr>
                                                                    </thead><tbody>
                                                                        {
                                                                        rows.map(r=><tr key={r._id}><td>{r.employee?.name||'—'}</td>
                                                                        <td>{r.month}</td>
                                                                        <td>₹{Number(r.basic).toLocaleString('en-IN')}</td>
                                                                        <td>₹{Number(r.allowances).toLocaleString('en-IN')}</td>
                                                                        <td>₹{Number(r.deductions).toLocaleString('en-IN')}</td>
                                                                        <td><b>₹{Number(r.netPay).toLocaleString('en-IN')}</b></td>
                                                                        </tr>)}
                                                                        </tbody>
                                                                        </table>{!rows.length&&<p className="empty-state">No payroll records have been created.</p>}
                                                                        </div>
                                                                        </div>
                                                                        </>
                                                                        }
