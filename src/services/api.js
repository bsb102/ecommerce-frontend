import axios from 'axios';

const BFF_URL = process.env.REACT_APP_BFF_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: BFF_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const productosService = {
  getAll: () => api.get('/api/productos'),
  getById: (id) => api.get(`/api/productos/${id}`),
  create: (producto) => api.post('/api/productos', producto),
  update: (id, producto) => api.put(`/api/productos/${id}`, producto),
  delete: (id) => api.delete(`/api/productos/${id}`),
};

export const pedidosService = {
  getAll: () => api.get('/api/pedidos'),
  getById: (id) => api.get(`/api/pedidos/${id}`),
  create: (pedido) => api.post('/api/pedidos', pedido),
  updateEstado: (id, estado) => api.patch(`/api/pedidos/${id}/estado`, { estado }),
};

export default api;
