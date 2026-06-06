import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const auth = {
  login: (data) => client.post('/auth/login', data),
  register: (data) => client.post('/auth/register', data),
}

export const projects = {
  list: () => client.get('/projects'),
  get: (id) => client.get(`/projects/${id}`),
  create: (formData) => client.post('/projects', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) => client.put(`/projects/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => client.delete(`/projects/${id}`),
}

export const skills = {
  list: () => client.get('/skills'),
  my: () => client.get('/skills/my-skills'),
  create: (data) => client.post('/skills', data),
  update: (id, data) => client.put(`/skills/${id}`, data),
  remove: (id) => client.delete(`/skills/${id}`),
}

export const messages = {
  list: () => client.get('/messages'),
  create: (data) => client.post('/messages', data),
}

export default client
