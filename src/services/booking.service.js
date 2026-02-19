import { apiService } from './api.service';

export const bookingService = {
  // Create a new booking
  async submitBooking(bookingData) {
    // Transform frontend data to match backend expectations
    const transformedData = {
      advocateId: bookingData.advocateId,
      slotId: bookingData.slotId,
      serviceType: bookingData.service,
      notes: bookingData.notes || '',
      clientName: bookingData.name,
      clientEmail: bookingData.email,
      clientPhone: bookingData.phone,
    };

    return apiService.post('/bookings', transformedData);
  },

  // Get all bookings for current user
  async getMyBookings() {
    return apiService.get('/bookings/my-bookings');
  },

  // Get booking by ID
  async getBookingById(id) {
    return apiService.get(`/bookings/${id}`);
  },

  // Confirm booking (for advocates)
  async confirmBooking(id) {
    return apiService.put(`/bookings/${id}/confirm`, {});
  },

  // Cancel booking
  async cancelBooking(id, reason) {
    return apiService.put(`/bookings/${id}/cancel`, { reason });
  },

  // Get booking statistics
  async getBookingStats() {
    return apiService.get('/bookings/stats');
  },
};
