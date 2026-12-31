import { createContext,useContext,useState } from 'react';
import React from 'react';
const AuthContext=createContext(null);
export function AuthProvider(
    {children})
    {const [user,setUser]=useState(()=>{
        try{return JSON.parse(localStorage.getItem('hrms_user'))}
        catch{return null}});
function login(data){
    localStorage.setItem('hrms_token',data.token);
    localStorage.setItem('hrms_user',JSON.stringify(data.user));
    setUser(data.user)}
function logout(){
    localStorage.removeItem('hrms_token');localStorage.removeItem('hrms_user');
    setUser(null)}
    return <AuthContext.Provider value={{user,login,logout}}>
        {children}
        </AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
