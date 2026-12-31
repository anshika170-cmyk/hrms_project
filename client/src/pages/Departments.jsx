import {useEffect,useState} from 'react';
import api from '../api';import PageTitle from '../components/PageTitle';
import {useAuth} from '../context/AuthContext';
import React from 'react';
export default function Departments(){
    const {user}=useAuth();
    const admin=user.role==='Admin';
    const [rows,setRows]=useState([]);
    const [name,setName]=useState('');
    const [description,setDescription]=useState('');
    const [error,setError]=useState('');
    async function load(){
        try{setRows((await api.get('/departments')).data)}
    catch(e){setError(e.response?.data?.message||'Could not load departments.')}}
    useEffect(()=>{load()},[]);
    async function add(e){e.preventDefault();try{await api.post('/departments',{name,description});
    setName('');setDescription('');load()}catch(e){setError(e.response?.data?.message||'Could not add department.')

    }}
    async function remove(id){if(confirm('Delete this department?')){
        try{await api.delete(`/departments/${id}`);
        load()}catch(e){setError(e.response?.data?.message||'Could not delete department.')}}
    }return (
    <>
    <PageTitle title="Departments" subtitle="Organise your people into teams and functions."/>
    {error&&<div className="alert alert-warning">{error}</div>}
    {admin&&<form className="content-card mb-4" onSubmit={add}>
        <h5>Create department</h5>
        <div className="form-grid"><div>
            <label className="form-label">Department name</label>
            <input className="form-control" value={name} onChange={e=>setName(e.target.value)} required/>
            </div>
            
            <div>
                <label className="form-label">Description</label>
                <input className="form-control" value={description} onChange={e=>setDescription(e.target.value)}/>
                </div>
                
                </div><button className="btn btn-primary mt-3">Add department</button></form>}
                <div className="department-grid">{rows.map((d,i)=><div className="content-card department-card" key={d._id}><div className="dept-symbol">{d.name[0]}</div>
                <h5>{d.name}</h5>
                <p>{d.description||'No description added yet.'}</p>
                <div className="dept-foot">
                    <span>Manager: {d.manager?.name||'Not assigned'}</span>{admin&&<button className="btn btn-sm btn-outline-danger" onClick={()=>remove(d._id)}>Delete</button>}</div></div>)}</div>
                    {!rows.length&&<div className="content-card empty-state">No departments yet. {admin?'Create the first department above.':''}</div>
                    }
                    </>
                )}
