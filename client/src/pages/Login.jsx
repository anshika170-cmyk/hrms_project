import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import api from '../api';
import {useAuth} from '../context/AuthContext';
export default function Login(){
    const [email,setEmail]=useState('admin@hrms.com');
    const [password,setPassword]=useState('Pass@123');
    const [error,setError]=useState('');
    const [busy,setBusy]=useState(false);
    const {login}=useAuth();
    const navigate=useNavigate();
async function submit(e){
    e.preventDefault();
    setError('');
    setBusy(true);
    try{const {data}=await api.post('/auth/login',{email,password});
    login(data);
    navigate('/')}
    catch(err){setError(err.response?.data?.message||'Could not connect to server.')}finally{setBusy(false)}}
return (
<>
<div className="login-page">
    <div className="login-art">
        <div className="brand brand-light">
            <span className="brand-icon">P</span>
            <span>PeopleDesk<small>HUMAN RESOURCES</small>
            </span></div>
            <div className="login-message">
                <span className="pill">PEOPLE FIRST. ALWAYS.</span>
                <h1>Great teams<br/>start with<br/>
                <em>great people.</em>
                </h1><p>One simple workspace for the people who make your organisation work.</p>
                </div><div className="login-footer">PEOPLEDESK · HRMS</div></div>
                <div className="login-form-wrap">
                    <form className="login-card" onSubmit={submit}>
                        <div className="eyebrow">YOUR WORKSPACE AWAITS</div>
                        <h2>Welcome back</h2><p className="muted">Sign in to continue to your dashboard.</p>
                        {error&&<div className="alert alert-danger py-2">{error}</div>}
                        <label className="form-label">Email address</label>
                        <input className="form-control form-control-lg mb-3" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
                        <label className="form-label">Password</label>
                        <input className="form-control form-control-lg mb-4" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
                        <button className="btn btn-primary btn-lg w-100" disabled={busy}>{busy?'Signing in...':'Sign in →'}</button>
                        <div className="demo-box">
                            <b>Demo accounts</b>
                            <small>Admin: admin@hrms.com</small>
                            <small>Manager: manager@hrms.com</small>
                            <small>Employee: employee@hrms.com</small>
                            <small>Password for all: Pass@123</small>
                            </div></form>
                            </div>
                            </div>
                           </> )}
