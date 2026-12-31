import {useEffect,useState} from 'react';
import api from '../api';
import PageTitle from '../components/PageTitle';
import {useAuth} from '../context/AuthContext';
const blank={employeeId:'',name:'',email:'',phone:'',designation:'',department:'',salary:0,status:'Active'
};
export default function Employees(){
    const {user}=useAuth();
    const admin=user.role==='Admin';
    const [rows,setRows]=useState([]);
    const [departments,setDepartments]=useState([]);
    const [form,setForm]=useState(blank);
    const [editing,setEditing]=useState('');
    const [search,setSearch]=useState('');
    const [error,setError]=useState('');
    const [show,setShow]=useState(false);
async function load(){
    try{const [e,d]=await Promise.all([api.get('/employees',{params:{search}}),api.get('/departments')]);
    setRows(e.data);setDepartments(d.data)}
    catch(err){setError(err.response?.data?.message||'Could not load employees.')}}useEffect(()=>{load()},[search]
);
function change(e){
    setForm({...form,[e.target.name]:e.target.value})}
    async function save(e){e.preventDefault();
        setError('');
        try{
            if(editing)await api.put(`/employees/${editing}`,form

            );
            else await api.post('/employees',form);
            setForm(blank);
            setEditing('');
            setShow(false);
            load()}
            catch(err){
                setError(err.response?.data?.message||'Could not save employee.')}
            }
function edit(row){
    setEditing(row._id);
    setForm({...row,department:row.department?._id||''});
    setShow(true)}
    async function remove(id){
        if(
            confirm('Delete this employee record?')){
                try{
                    await api.delete(`/employees/${id}`);
                    load()}catch(err){
                        setError(err.response?.data?.message||'Delete failed.')}}}
return <>
<PageTitle title="Employees" subtitle="Manage employee information and job details." action={
    admin&&<button className="btn btn-primary" onClick={()=>{setForm(blank);setEditing('');setShow(!show)}}>
        ＋ Add employee
        </button>}/>
        {error&&<div className="alert alert-warning">{error}</div>}
        {show&&admin&&<form className="content-card mb-4" onSubmit={save}>
            <h5>{editing?'Edit employee':'Add a new employee'}</h5>
            <div className="form-grid">{[['employeeId','Employee ID'],['name','Full name'],['email','Email'],['phone','Phone'],['designation','Designation'],['salary','Monthly salary']].map(([name,label])=><div key={name}><label className="form-label">
                {label}
                </label>
                <input className="form-control" name={name} value={form[name]??''} onChange={change} required={['employeeId','name','email'].includes(name)} type={name==='salary'?'number':'text'}/>
                </div>
                )}
                <div>
                    <label className="form-label">
                        Department
                        </label>
                        <select className="form-select" name="department" value={form.department} onChange={change}>
                            <option value="">
                                Select department
                                </option>
                                {departments.map(d=><option value={d._id} key={d._id}>
                                    {d.name}
                                    </option>)}
                                    </select>
                                    </div>
                                    <div>
                                        <label className="form-label">
                                            Status
                                            </label>
                                            <select className="form-select" name="status" value={form.status} onChange={change}>
                                                <option>Active</option>
                                                <option>Inactive</option>
                                                </select></div>
                                                </div>
                                                <button className="btn btn-primary mt-3">Save employee</button> 
                                                <button type="button" className="btn btn-light mt-3" onClick={()=>setShow(false)}>
                                                    Cancel
                                                    </button>
                                                    </form>
                                                    }
                                                    <div className="content-card">
                                                        <div className="table-toolbar">
                                                            <div>
                                                                <h5>Employee directory</h5>
                                                                <p>{rows.length} record(s) found</p>
                                                                </div>
                                                                <input className="form-control search-input" placeholder="Search name, email or ID..." value={search} onChange={e=>setSearch(e.target.value)}/>
                                                                </div>
                                                                <div className="table-responsive">
                                                                    <table className="table align-middle">
                                                                        <thead>
                                                                            <tr>
                                                                                <th>EMPLOYEE</th>
                                                                                <th>DEPARTMENT</th>
                                                                                <th>DESIGNATION</th>
                                                                                <th>STATUS</th>
                                                                                {admin&&<th>ACTIONS</th>
                                                                                }</tr></thead>
                                                                                <tbody>{rows.map(r=><tr key={r._id}><td><div className="person-cell"><span className="table-avatar">{r.name?.[0]}</span>
                                                                                <span>
                                                                                    <b>{r.name}</b>
                                                                                    <small>{r.employeeId} · {r.email}</small>
                                                                                    </span></div>
                                                                                    </td>
                                                                                    <td>{r.department?.name||'—'}</td>
                                                                                    <td>{r.designation||'—'}</td>
                                                                                    <td><span className={`status ${r.status==='Active'?'approved':'rejected'}`}>{r.status}</span>
                                                                                    </td>{admin&&<td><button className="btn btn-sm btn-light me-1" onClick={()=>edit(r)}>Edit</button>
                                                                                    <button className="btn btn-sm btn-outline-danger" onClick={()=>remove(r._id)}>Delete</button></td>
                                                                                    }</tr>
                                                                                )}</tbody>
                                                                                </table>{rows.length===0&&<p className="empty-state">No employees found. {admin?'Add your first employee above.':''}</p>
                                                                                }</div>
                                                                                </div>
                                                                                </>
                                                                                }
