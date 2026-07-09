import api from './api';

const carService = {
  getAllCars: (params) => api.get('/cars', { params }),
  getCarById: (id) => api.get(`/cars/${id}`),
  createCar: (data) => api.post('/cars', data),
  updateCar: (id, data) => api.put(`/cars/${id}`, data),
  deleteCar: (id) => api.delete(`/cars/${id}`),
  getFeaturedCars: () => api.get('/cars/featured'),
  searchCars: (params) => api.get('/cars/search', { params }),
};

export default carService;
