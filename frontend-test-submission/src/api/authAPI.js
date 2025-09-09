import axios from 'axios';

const BASE_URL = 'http://localhost:3001/evaluation-service';

export async function registerUser(userData) {
  try {
    const response = await axios.post(`${BASE_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Registration failed');
  }
}

export async function authenticateUser(authData) {
  try {
    const response = await axios.post(`${BASE_URL}/auth`, authData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Authentication failed');
  }
}
