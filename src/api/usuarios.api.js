import axiosInstance from './axios.config';

// Export nombrado
export const usuariosAPI = {
  login: async (credentials) => {
    const response = await axiosInstance.post('/usuarios/login', credentials);
    return response.data;
  },

  getAll: async (params = {}) => {
    const response = await axiosInstance.get('/usuarios', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await axiosInstance.get(`/usuarios/${id}`);
    return response.data;
  },

  create: async (userData) => {
    const response = await axiosInstance.post('/usuarios', userData);
    return response.data;
  },

  update: async (id, userData) => {
    const response = await axiosInstance.put(`/usuarios/${id}`, userData);
    return response.data;
  },

  delete: async (id) => {
    const response = await axiosInstance.delete(`/usuarios/${id}`);
    return response.data;
  },
};

