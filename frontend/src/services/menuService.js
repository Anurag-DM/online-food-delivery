import api from './api'
export const menuService = {
  getByRestaurant:    (id)       => api.get(`/menu-items/restaurant/${id}`),
  getAllByRestaurant: (id)       => api.get(`/menu-items/restaurant/${id}/all`),
  getById:           (id)       => api.get(`/menu-items/${id}`),
  search:            (keyword)  => api.get(`/menu-items/search?keyword=${keyword}`),
  create:            (data)     => api.post('/menu-items', data),
  update:            (id, data) => api.put(`/menu-items/${id}`, data),
  toggle:            (id)       => api.patch(`/menu-items/${id}/toggle-availability`),
  delete:            (id)       => api.delete(`/menu-items/${id}`),
}
