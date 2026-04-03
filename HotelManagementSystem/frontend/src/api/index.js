import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// Rooms
export const roomsApi = {
  getAll: () => api.get('/api/rooms'),
  getById: (id) => api.get(`/api/rooms/${id}`),
  getAvailable: () => api.get('/api/rooms/available'),
  create: (data) => api.post('/api/rooms', data),
  update: (id, data) => api.put(`/api/rooms/${id}`, data),
  updateStatus: (id, status) => api.patch(`/api/rooms/${id}/status?status=${status}`),
  delete: (id) => api.delete(`/api/rooms/${id}`),
}

// Guests
export const guestsApi = {
  getAll: () => api.get('/api/guests'),
  getById: (id) => api.get(`/api/guests/${id}`),
  search: (query) => api.get(`/api/guests/search?query=${query}`),
  create: (data) => api.post('/api/guests', data),
  update: (id, data) => api.put(`/api/guests/${id}`, data),
  delete: (id) => api.delete(`/api/guests/${id}`),
}

// Bookings
export const bookingsApi = {
  getAll: () => api.get('/api/bookings'),
  getById: (id) => api.get(`/api/bookings/${id}`),
  getByGuest: (guestId) => api.get(`/api/bookings/guest/${guestId}`),
  create: (data) => api.post('/api/bookings', data),
  checkIn: (id) => api.patch(`/api/bookings/${id}/checkin`),
  checkOut: (id) => api.patch(`/api/bookings/${id}/checkout`),
  cancel: (id) => api.patch(`/api/bookings/${id}/cancel`),
}

// Dashboard
export const dashboardApi = {
  getStats: () => api.get('/api/dashboard/stats'),
}

export default api
