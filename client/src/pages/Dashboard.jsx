import {useEffect,useState} from 'react';
import api from '../api';
import PageTitle from '../components/PageTitle';
import {Users,Building2,CalendarCheck,Clock,Wallet,ArrowUpRight} from 'lucide-react';
export default function Dashboard(){
    const [stats,setStats]=useState({employees:0,departments:0,present:0,pendingLeaves:0,payrollTotal:0});
    const [error,setError]=useState('');useEffect(()=>{api.get('/dashboard').then(r=>setStats(r.data)).catch(e=>setError(e.response?.data?.message||'Could not load dashboard.'));

    },[]);
const cards=[['Active employees',stats.employees,Users,'#e9f2ff'],['Departments',stats.departments,Building2,'#f2edff'],['Present today',stats.present,CalendarCheck,'#e8f7f0'],['Pending leave',stats.pendingLeaves,Clock,'#fff3e7']];
return <>
<PageTitle title="Dashboard" subtitle="A quick overview of what's happening across your organisation."/>
<div className="welcome-banner">
    <div>
        <span className="pill pill-white">YOUR PEOPLE, AT A GLANCE</span>
        <h3>Good work starts with<br/>knowing your people.</h3>
        <p>Keep your team organised, supported and moving forward.</p>
        </div><div className="banner-shape">✳</div>
        </div>{error&&<div className="alert alert-warning">{error}</div>}
            <div className="stats-grid">{cards.map(([label,value,Icon,bg])=>
                <div className="stat-card" key={label}><div className="stat-top">
                    <span>{label}</span>
                    <span className="stat-icon" style={{background:bg}}>
                        <Icon size={19}/></span>
                        </div>
                        <strong>{value}</strong>
                        <small>Current overview <ArrowUpRight size={13}/></small>
                        </div>)}</div>
                        <div className="content-card mt-4">
                            <div className="card-heading">
                                <div>
                                    <h5>Payroll overview</h5>
                                    <p>Combined net pay from recorded payroll entries</p></div>
                                    <span className="soft-tag">ALL RECORDS</span></div>
                                    <div className="payroll-total">
                                        <Wallet size={22}/><span>₹{Number(stats.payrollTotal).toLocaleString('en-IN')}</span></div><p className="muted small mb-0">Add payroll entries from the Payroll section to update this amount.</p>
                                        </div>
                                        </>
                                        }
