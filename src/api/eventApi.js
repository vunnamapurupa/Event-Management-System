import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/events';

const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

export const createEvent = (eventData) => {
  return axios.post(API_BASE_URL, eventData, authHeader());
};

export const getAllEvents = () => {
  return axios.get(API_BASE_URL, authHeader());
};

export const getEventById = (id) => {
  return axios.get(`${API_BASE_URL}/${id}`, authHeader());
};

export const updateEvent = (id, eventData) => {
  return axios.put(`${API_BASE_URL}/${id}`, eventData, authHeader());
};

export const deleteEvent = (id) => {
  return axios.delete(`${API_BASE_URL}/${id}`, authHeader());
};

export const registerForEvent = (id) => {
  return axios.post(`${API_BASE_URL}/${id}/register`, {}, authHeader());
};

export const cancelRegistration = (id) => {
  return axios.delete(`${API_BASE_URL}/${id}/register`, authHeader());
};

export const searchEvents = (title) => {
  return axios.get(`${API_BASE_URL}/search?title=${encodeURIComponent(title)}`, authHeader());
};