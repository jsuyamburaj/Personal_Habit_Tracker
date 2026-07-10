import API from './api';

export const completionService = {
  async toggle(habitId, date) {
    const response = await API.post(`/completions/habits/${habitId}/complete`, { date });
    return response.data;
  },

  async getByHabit(habitId) {
    const response = await API.get(`/completions/habits/${habitId}/completions`);
    return response.data;
  },

  async getToday() {
    const response = await API.get('/completions/today');
    return response.data;
  }
};