import axios from 'axios';

const BASE_URL = 'http://localhost:3001/evaluation-service';

export async function createShortURL(data) {
  try {
    const response = await axios.post(`${BASE_URL}/shorturls`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Network Error' };
  }
}

export async function getStats(shortcode) {
  try {
    const response = await axios.get(`${BASE_URL}/shorturls/${shortcode}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Network Error' };
  }
}
