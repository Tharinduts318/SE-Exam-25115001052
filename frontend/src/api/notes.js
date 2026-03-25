import { apiRequest } from './client';

export const getNotesApi = () => apiRequest('/notes');
export const getNoteApi = (id) => apiRequest(`/notes/${id}`);
export const createNoteApi = (payload) => apiRequest('/notes', { method: 'POST', body: JSON.stringify(payload) });
export const updateNoteApi = (id, payload) => apiRequest(`/notes/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteNoteApi = (id) => apiRequest(`/notes/${id}`, { method: 'DELETE' });
