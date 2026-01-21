import axios from 'axios';

const api = axios.create({
    baseURL : import.meta.env.VITE_BASE_URL,
    withCredentials: true,
    headers:{
        "Content-Type":"application/json",
        Accept: "application/json"
    }
})

export const Login = (data)=>api.post('/api/user/login',data);
export const Register = (data)=>api.post('/api/user/register',data);
export const getUserData = ()=>api.get('/api/user');
export const logout =()=>api.post('/api/user/logout');

export default api;