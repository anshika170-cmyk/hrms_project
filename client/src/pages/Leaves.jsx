import {useEffect,useState} from 'react';
import api from '../api';
import PageTitle from '../components/PageTitle';
import {useAuth} from '../context/AuthContext';
export default function Leaves(){
    const {user}=useAuth();
    const review=['Admin','Manager'].includes(user.role);
    const [rows,setRows]=useState([]);
    const [form,setForm]=useState({type:'Casual',startDate:'',endDate:'',reason:''});
    const [message,setMessage]=useState('');
    const [error,setError]=useState('');
    async function load(){
        try{
            setRows((await api.get('/leaves')).data)
        }
        catch(e){setError(e.response?.data?.message||'Could not load leave requests.')}}useEffect(()=>{load()},[]);
        async function apply(e){
            e.preventDefault();
            setError('');
            setMessage('');
            try{await api.post('/leaves',form);
                setMessage('Your leave request has been submitted.');
                setForm({
                    type:'Casual',startDate:'',endDate:'',reason:''});load()
                }
                catch(e){
                    setError(e.response?.data?.message||'Could not submit request.')}}
                    async function decide(id,status){
                        try{await api.put(`/leaves/${id}/status`,{status});
                        load()
                    }catch(e){setError(e.response?.data?.message||'Could not update request.')

                    }}
                    return (
                    <>
                    <PageTitle title="Leave management" subtitle="Apply for time off or review team requests."/>
                    {message&&<div className="alert alert-success">{message}</div>}
                    {error&&<div className="alert alert-warning">{error}</div>}
                    {user.role==='Employee'&&<form className="content-card mb-4" onSubmit={apply}>
                        <h5>Apply for leave</h5>
                        <div className="form-grid"><div>
                            <label className="form-label">Leave type</label>
                            <select className="form-select" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                                <option>Casual</option>
                                <option>Sick</option>
                                <option>Earned</option>
                                </select></div>
                                <div><label className="form-label">Start date</label>
                                <input className="form-control" type="date" value={form.startDate} onChange={e=>setForm({...form,startDate:e.target.value})} required/></div>
                                <div>
                                    <label className="form-label">End date</label>
                                    <input className="form-control" type="date" value={form.endDate} onChange={e=>setForm({...form,endDate:e.target.value})} required/></div>
                                    <div>
                                        <label className="form-label">Reason</label>
                                        <input className="form-control" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} required/>
                                        </div>
                                        </div>
                                        <button className="btn btn-primary mt-3">Submit request</button>
                                        </form>
                                        }<div className="content-card">
                                            <div className="card-heading">
                                                <div><h5>Leave requests</h5>
                                                <p>Track the status of every request</p></div>
                                                </div><div className="table-responsive">
                                                    <table className="table align-middle">
                                                        <thead>
                                                            <tr>
                                                                <th>EMPLOYEE</th>
                                                                <th>TYPE</th>
                                                                <th>DATES</th>
                                                                <th>REASON</th>
                                                                <th>STATUS</th>
                                                                {review&&<th>REVIEW</th>}</tr>
                                                                </thead>
                                                                <tbody>{rows.map(r=><tr key={r._id}><td>{r.employee?.name||'—'}</td>
                                                                <td>{r.type}</td>
                                                                <td>{new Date(r.startDate).toLocaleDateString()} – {new Date(r.endDate).toLocaleDateString()}</td>
                                                                <td>{r.reason}</td>
                                                                <td>
                                                                    <span className={`status ${r.status.toLowerCase()}`}>{r.status}</span>
                                                                    </td>{review&&<td>{r.status==='Pending'?<>
                                                                    <button className="btn btn-sm btn-success me-1" onClick={()=>decide(r._id,'Approved')}>
                                                                        Approve</button>
                                                                        <button className="btn btn-sm btn-outline-danger" onClick={()=>decide(r._id,'Rejected')}>Reject
                                                                            
                                                                            </button>
                                                                            </>:'Reviewed'}
                                                                            </td>
                                                                            }</tr>
                                                                        )}</tbody>
                                                                        </table>{!rows.length&&<p className="empty-state">No leave requests found.</p>}</div>
                                                                        </div>
                                                                        </>)}
