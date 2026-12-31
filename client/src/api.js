import axios from 'axios';
// Every request automatically includes the login token, if one exists.
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
api.interceptors.request.use(config=>{const token=localStorage.getItem('hrms_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
export default api;
