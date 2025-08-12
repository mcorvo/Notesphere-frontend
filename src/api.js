import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8000' });

export const createNote = (content) => API.post('/notes', { content });
export const searchNotes = (query) => API.get('/search', { params: { query } });
export const getMergedSummaries = () => API.get('/merged');
