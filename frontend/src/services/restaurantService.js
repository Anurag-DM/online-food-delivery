import api from './api'
export const restaurantService = {
  getAll:    ()         => api.get('/restaurants'),
  getOpen:   ()         => api.get('/restaurants/open'),
  getById:   (id)       => api.get(`/restaurants/${id}`),
  search:    (keyword)  => api.get(`/restaurants/search?keyword=${keyword}`),
  create:    (data)     => api.post('/restaurants', data),
  update:    (id, data) => api.put(`/restaurants/${id}`, data),
  delete:    (id)       => api.delete(`/restaurants/${id}`),
}
