import api from './api'
export const orderService = {
  placeOrder:   (data)       => api.post('/orders', data),
  getMyOrders:  ()           => api.get('/orders/my-orders'),
  getById:      (id)         => api.get(`/orders/${id}`),
  trackOrder:   (num)        => api.get(`/orders/track/${num}`),
  cancelOrder:  (id)         => api.patch(`/orders/${id}/cancel`),
  // Admin
  getAllOrders:      ()       => api.get('/admin/orders'),
  updateStatus:     (id, s)  => api.patch(`/admin/orders/${id}/status?status=${s}`),
  getByRestaurant:  (id)     => api.get(`/admin/orders/restaurant/${id}`),
}
