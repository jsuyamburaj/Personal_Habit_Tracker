import API from './api';

export const analyticsService = {
  async getWeekly() {
    const response = await API.get('/analytics/weekly');
    return response.data;
  },

  async getMonthly() {
    const response = await API.get('/analytics/monthly');
    return response.data;
  },

  async getCategories() {
    const response = await API.get('/analytics/categories');
    return response.data;
  },

  async getMostConsistent() {
    const response = await API.get('/analytics/most-consistent');
    return response.data;
  }
};