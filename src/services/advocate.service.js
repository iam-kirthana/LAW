import { apiService } from './api.service';

export const advocateService = {
  // Get all advocates
  async getAllAdvocates() {
    try {
      const response = await apiService.get('/advocates');
      return response.data || response;
    } catch (error) {
      console.error('Error fetching advocates:', error);
      throw new Error('Failed to load advocates. Please try again later.');
    }
  },

  // Get advocate by ID
  async getAdvocateById(id) {
    try {
      const response = await apiService.get(`/advocates/${id}`);
      return response.data || response;
    } catch (error) {
      console.error('Error fetching advocate:', error);
      throw new Error('Failed to load advocate details.');
    }
  },

  // Get available slots for an advocate on a specific date
  async getAvailableSlots(advocateId, date) {
    try {
      const response = await apiService.get(`/advocates/${advocateId}/slots?date=${date}`);
      return response.data || response;
    } catch (error) {
      console.error('Error fetching available slots:', error);
      throw new Error('Failed to load available time slots.');
    }
  },

  // Get advocates by specialization
  async getAdvocatesBySpecialization(specialization) {
    try {
      const response = await apiService.get(`/advocates?specialization=${encodeURIComponent(specialization)}`);
      return response.data || response;
    } catch (error) {
      console.error('Error fetching advocates by specialization:', error);
      throw new Error('Failed to filter advocates.');
    }
  },

  // Get advocate statistics
  async getAdvocateStats() {
    try {
      const response = await apiService.get('/advocates/stats');
      return response.data || response;
    } catch (error) {
      console.error('Error fetching advocate stats:', error);
      return null;
    }
  },
};
