import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);

  const { data } = await axios.post(`${API_BASE}/resume/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return data;
};

