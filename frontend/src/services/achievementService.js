import API from './api';

export const achievementService = {
  async getAll() {
    const response = await API.get('/achievements');
    return response.data;
  },

  async checkMilestones(habitId, streak) {
    const response = await API.post('/achievements/check', { habitId, streak });
    return response.data;
  },

  async getRecent() {
    const response = await API.get('/achievements/recent');
    return response.data;
  }
};