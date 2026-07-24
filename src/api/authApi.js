import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/auth';

export const registerUser = (userData) => {
  return axios.post(`${API_BASE_URL}/register`, userData);
};

export const loginUser = (credentials) => {
  return axios.post(`${API_BASE_URL}/login`, credentials);
};