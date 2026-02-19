import { apiService } from './api.service';

export const contactService = {
  // Submit contact form
  async submitForm(formData) {
    try {
      const response = await apiService.post('/contact', formData);
      return response;
    } catch (error) {
      console.error('Error submitting contact form:', error);
      throw new Error(error.message || 'Failed to submit contact form. Please try again.');
    }
  },

  // Get all contact submissions (admin only)
  async getAllContacts() {
    return apiService.get('/contact');
  },

  // Get contact by ID (admin only)
  async getContactById(id) {
    return apiService.get(`/contact/${id}`);
  },

  // Update contact status (admin only)
  async updateContactStatus(id, status) {
    return apiService.put(`/contact/${id}/status`, { status });
  },
};
