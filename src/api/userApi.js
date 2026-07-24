import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/users';

export const getAllUsers = () => {
  return axios.get(API_BASE_URL, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });
};