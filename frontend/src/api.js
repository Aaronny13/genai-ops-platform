import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8000' })

export const runPrompt = (data) => api.post('/api/run', data)
export const comparePrompts = (data) => api.post('/api/compare', data)
export const getRuns = () => api.get('/api/runs')
export const getRun = (id) => api.get(`/api/runs/${id}`)