import { NavLink,Outlet,useNavigate } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext';
import React from 'react';
export default function Layout()
{
    const {user,logout}=useAuth();
    const navigate=useNavigate();
    const admin=user?.role==='Admin';
    const canReview=['Admin','Manager'].includes(user?.role);
const links=[['Dashboard','/'],['Employees','/employees'],['Departments','/departments'],['Attendance','/attendance'],['Leave','/leaves'],['Payroll','/payroll']
];
return <div className="app-shell">
    <aside className="sidebar">
        <div className="brand">
            <span className="brand-icon">P</span>
            <span>PeopleDesk<small>HUMAN RESOURCES</small>
            </span></div>
            <div className="menu-label">WORKSPACE</div>
            {links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} className={({isActive})=>`nav-item ${isActive?'active':''}`}>
            <span>{label}</span>
            </NavLink>)}
            <div className="sidebar-note">A simple place to manage people and work.</div>
            </aside><main className="main-area"><header className="topbar"><div>
                <span className="eyebrow">HUMAN RESOURCE MANAGEMENT</span><h5 className="mb-0">Welcome back, {user?.name?.split(' ')[0]}</h5>
                </div>
                <div className="user-area">
                    <div className="avatar">{user?.name?.[0]}</div>
                    <div className="user-details"><b>{user?.name}</b>
                    <small>{user?.role}</small></div><button className="btn btn-sm btn-outline-secondary" onClick={()=>{logout();navigate('/login')}}>Logout</button></div></header><div className="page-content"><Outlet/></div></main></div>}
