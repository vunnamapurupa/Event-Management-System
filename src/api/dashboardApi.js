import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/dashboard';

export const getDashboardStats = () => {
  return axios.get(`${API_BASE_URL}/stats`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });
};