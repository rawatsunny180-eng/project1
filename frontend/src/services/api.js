import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  if (localStorage.getItem('token')) {
    req.headers['x-auth-token'] = localStorage.getItem('token');
  }
  return req;
});

// Auth
export const login = (formData) => API.post('/auth/login', formData);
export const signup = (formData) => API.post('/auth/signup', formData);

// Farmer
export const addCrop = (cropData) => API.post('/farmer/crops', cropData);
export const getFarmerCrops = () => API.get('/farmer/crops');

// Company
export const searchCrops = (params) => API.get('/company/crops', { params });
export const buyCrop = (id) => API.put(`/company/crops/buy/${id}`);