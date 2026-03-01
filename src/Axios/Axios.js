import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

// 🔹 Get token from localStorage
const getAuthHeader = () => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: token ? `Bearer ${token}` : ''
      }
    };
  }
  return {};
};

// 🔹 GET
export const httpGet = async (url) => {
  try {
    const res = await axios.get(`${BASE_URL}${url}`, getAuthHeader());
    return res.data;
  } catch (error) {
    console.error(error.response?.data || error.message);
    throw error;
  }
};

// 🔹 POST
export const httpPost = async (url, data) => {
  try {
    const res = await axios.post(
      `${BASE_URL}${url}`,
      data,
      getAuthHeader()
    );
    return res.data;
  } catch (error) {
    console.error(error.response?.data || error.message);
    throw error;
  }
};

// 🔹 PUT
export const httpPut = async (url, data) => {
  try {
    const res = await axios.put(
      `${BASE_URL}${url}`,
      data,
      getAuthHeader()
    );
    return res.data;
  } catch (error) {
    console.error(error.response?.data || error.message);
    throw error;
  }
};

// 🔹 DELETE
export const httpDelete = async (url) => {
  try {
    const res = await axios.delete(
      `${BASE_URL}${url}`,
      getAuthHeader()
    );
    return res.data;
  } catch (error) {
    console.error(error.response?.data || error.message);
    throw error;
  }
};